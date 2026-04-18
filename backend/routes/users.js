import { Router } from 'express';
import { supabase } from '../server.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/:id', async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, name, bio, location, profile_image, rating, total_reviews, expertise, is_provider, created_at, social_links')
      .eq('id', req.params.id)
      .single();
    
    if (error || !data) return res.status(404).json({ error: 'User not found' });
    res.json({ user: data });
  } catch (err) {
    next(err);
  }
});

router.put('/profile', authenticate, async (req, res, next) => {
  try {
    const { name, bio, location, phone, expertise, social_links, profile_image } = req.body;
    
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (bio !== undefined) updates.bio = bio;
    if (location !== undefined) updates.location = location;
    if (phone !== undefined) updates.phone = phone;
    if (expertise !== undefined) updates.expertise = expertise;
    if (social_links !== undefined) updates.social_links = social_links;
    if (profile_image !== undefined) updates.profile_image = profile_image;
    updates.updated_at = new Date().toISOString();
    
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', req.user.id)
      .select()
      .single();
    
    if (error) return res.status(500).json({ error: error.message });
    res.json({ user: data });
  } catch (err) {
    next(err);
  }
});

export default router;
