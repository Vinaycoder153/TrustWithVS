import { Router } from 'express';
import { supabase } from '../server.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/stats', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const [
      { count: totalUsers },
      { count: totalServices },
      { count: totalBookings },
      { count: premiumUsers }
    ] = await Promise.all([
      supabase.from('users').select('*', { count: 'exact', head: true }),
      supabase.from('services').select('*', { count: 'exact', head: true }),
      supabase.from('bookings').select('*', { count: 'exact', head: true }),
      supabase.from('users').select('*', { count: 'exact', head: true }).eq('subscription_tier', 'premium')
    ]);
    
    res.json({
      stats: {
        totalUsers: totalUsers || 0,
        totalServices: totalServices || 0,
        totalBookings: totalBookings || 0,
        premiumUsers: premiumUsers || 0
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
