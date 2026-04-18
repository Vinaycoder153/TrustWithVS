import { Router } from 'express';
import { supabase } from '../server.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;
    
    let query = supabase
      .from('offers')
      .select(`*, service:services(id, title, category)`)
      .eq('is_active', true)
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false });
    
    if (category && category !== 'all') {
      query = query.eq('service.category', category);
    }
    
    const { data, error } = await query;
    if (error) return res.status(500).json({ error: error.message });
    
    res.json({ offers: data || [] });
  } catch (err) {
    next(err);
  }
});

export default router;
