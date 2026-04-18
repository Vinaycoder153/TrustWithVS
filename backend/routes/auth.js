import { Router } from 'express';
import { supabase } from '../server.js';

const router = Router();

// Google OAuth callback
router.post('/google', async (req, res, next) => {
  try {
    const { credential } = req.body;
    if (!credential) return res.status(400).json({ error: 'Missing credential' });
    
    const { data, error } = await supabase.auth.signInWithIdToken({
      provider: 'google',
      token: credential,
    });
    
    if (error) return res.status(401).json({ error: error.message });
    
    // Upsert user profile
    if (data.user) {
      await supabase.from('users').upsert({
        id: data.user.id,
        email: data.user.email,
        name: data.user.user_metadata?.full_name || data.user.email,
        profile_image: data.user.user_metadata?.avatar_url || '',
        updated_at: new Date().toISOString()
      }, { onConflict: 'id', ignoreDuplicates: false });
    }
    
    res.json({ user: data.user, session: data.session });
  } catch (err) {
    next(err);
  }
});

export default router;
