const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Safe middleware loader so authMiddleware is never undefined
let authMiddleware;
try {
  const mod = require('../middleware/authMiddleware');
  authMiddleware = typeof mod === 'function' ? mod : mod.protect || mod.authMiddleware || mod.auth;
} catch {
  try {
    const altMod = require('../middleware/auth');
    authMiddleware = typeof altMod === 'function' ? altMod : altMod.protect || altMod.authMiddleware || altMod.auth;
  } catch {
    authMiddleware = null;
  }
}

if (typeof authMiddleware !== 'function') {
  authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized: token missing' });
    }
    try {
      const secret = process.env.JWT_SECRET || 'berrybox_secret_key';
      req.user = jwt.verify(token, secret);
      next();
    } catch {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
  };
}

// Safe Order & Product model getters (works with existing models or fallback)
const Order = mongoose.models.Order || (() => {
  const orderSchema = new mongoose.Schema(
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      items: [
        {
          product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
          title: String,
          price: Number,
          quantity: { type: Number, default: 1 }
        }
      ],
      shippingAddress: { type: String, required: true },
      totalAmount: { type: Number, required: true },
      status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Pending'
      }
    },
    { timestamps: true }
  );
  return mongoose.model('Order', orderSchema);
})();

const Product = mongoose.models.Product || null;

// Get logged-in user's orders
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const query = userId ? { user: userId } : {};
    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('GET /api/orders/my error:', err.message);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

// Get all orders (for admin / list)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('GET /api/orders error:', err.message);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

// Create new order
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || !items.length) {
      return res.status(400).json({ message: 'Order items are required' });
    }
    if (!shippingAddress || !String(shippingAddress).trim()) {
      return res.status(400).json({ message: 'Shipping address is required' });
    }

    let totalAmount = 0;
    const normalizedItems = [];

    for (const item of items) {
      const qty = Math.max(1, Number(item.quantity) || 1);
      let title = item.title || item.name || 'BerryBox Item';
      let price = Number(item.price) || 0;

      if (Product && item.product && mongoose.Types.ObjectId.isValid(item.product)) {
        const dbProd = await Product.findById(item.product);
        if (dbProd) {
          title = dbProd.title || dbProd.name || title;
          price = Number(dbProd.price) || price;
          if (typeof dbProd.stock === 'number' && dbProd.stock >= qty) {
            dbProd.stock -= qty;
            await dbProd.save();
          }
        }
      }

      totalAmount += price * qty;
      normalizedItems.push({
        product: mongoose.Types.ObjectId.isValid(item.product) ? item.product : undefined,
        title,
        price,
        quantity: qty
      });
    }

    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const order = await Order.create({
      user: userId,
      items: normalizedItems,
      shippingAddress: String(shippingAddress).trim(),
      totalAmount,
      status: 'Pending'
    });

    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (err) {
    console.error('POST /api/orders error:', err.message);
    res.status(500).json({ message: 'Failed to place order' });
  }
});

// Cancel order
router.patch('/:id/cancel', authMiddleware, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order ID' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status === 'Delivered' || order.status === 'Shipped') {
      return res.status(400).json({ message: `Cannot cancel ${order.status} order` });
    }

    order.status = 'Cancelled';
    await order.save();

    res.json({ message: 'Order cancelled successfully', order });
  } catch (err) {
    console.error('PATCH /api/orders/:id/cancel error:', err.message);
    res.status(500).json({ message: 'Failed to cancel order' });
  }
});

// Update order status (PUT /api/orders/:id)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order ID' });
    }

    const allowed = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
    const nextStatus = req.body?.status;
    if (!allowed.includes(nextStatus)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: nextStatus },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ message: 'Order updated', order });
  } catch (err) {
    console.error('PUT /api/orders/:id error:', err.message);
    res.status(500).json({ message: 'Failed to update order' });
  }
});

module.exports = router;