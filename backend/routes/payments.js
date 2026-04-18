import { Router } from 'express';
import crypto from 'crypto';
import { supabase, razorpay } from '../server.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/create-order', authenticate, async (req, res, next) => {
  try {
    if (!razorpay) return res.status(503).json({ error: 'Payment service not configured' });
    
    const { plan } = req.body; // 'monthly' or 'annual'
    const amount = plan === 'annual' ? 999900 : 99900; // in paise
    
    const order = await razorpay.orders.create({
      amount,
      currency: 'INR',
      receipt: `order_${req.user.id}_${Date.now()}`,
      notes: { userId: req.user.id, plan }
    });
    
    res.json({ order });
  } catch (err) {
    next(err);
  }
});

router.post('/verify', authenticate, async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, plan } = req.body;
    
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing payment verification fields' });
    }
    
    // Verify signature
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(body)
      .digest('hex');
    
    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ error: 'Invalid payment signature' });
    }
    
    // Update subscription in database
    const expiresAt = new Date();
    if (plan === 'annual') {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    } else {
      expiresAt.setMonth(expiresAt.getMonth() + 1);
    }
    
    const { error } = await supabase
      .from('users')
      .update({
        subscription_tier: 'premium',
        subscription_expires_at: expiresAt.toISOString(),
        payment_id: razorpay_payment_id
      })
      .eq('id', req.user.id);
    
    if (error) return res.status(500).json({ error: error.message });
    
    res.json({ success: true, message: 'Subscription upgraded to premium' });
  } catch (err) {
    next(err);
  }
});

export default router;
