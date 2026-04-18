import { Router } from 'express';
import { supabase } from '../server.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/', authenticate, async (req, res, next) => {
  try {
    const { service_id, provider_id, rating, title, content } = req.body;
    
    if (!service_id || !provider_id || !rating || !content) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    
    const { data, error } = await supabase
      .from('reviews')
      .insert({
        service_id,
        reviewer_id: req.user.id,
        provider_id,
        rating: parseInt(rating),
        title: title || '',
        content
      })
      .select()
      .single();
    
    if (error) {
      if (error.code === '23505') return res.status(409).json({ error: 'You have already reviewed this service' });
      return res.status(500).json({ error: error.message });
    }
    
    res.status(201).json({ review: data });
  } catch (err) {
    next(err);
  }
});

export default router;
