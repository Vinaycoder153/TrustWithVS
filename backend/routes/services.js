import { Router } from 'express';
import { supabase } from '../server.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// GET /api/services - list with filters
router.get('/', async (req, res, next) => {
  try {
    const { category, search, minRating, minPrice, maxPrice, sort = 'created_at', page = 1, limit = 12 } = req.query;
    
    let query = supabase
      .from('services')
      .select(`*, provider:users(id, name, profile_image, rating, is_provider)`)
      .eq('is_active', true);
    
    if (category && category !== 'all') query = query.eq('category', category);
    if (search) query = query.ilike('title', `%${search}%`);
    if (minRating) query = query.gte('rating', parseFloat(minRating));
    if (minPrice) query = query.gte('price', parseFloat(minPrice));
    if (maxPrice) query = query.lte('price', parseFloat(maxPrice));
    
    const sortMap = {
      'newest': { column: 'created_at', ascending: false },
      'top_rated': { column: 'rating', ascending: false },
      'price_asc': { column: 'price', ascending: true },
      'price_desc': { column: 'price', ascending: false },
      'created_at': { column: 'created_at', ascending: false }
    };
    const sortConfig = sortMap[sort] || sortMap['created_at'];
    query = query.order(sortConfig.column, { ascending: sortConfig.ascending });
    
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query = query.range(offset, offset + parseInt(limit) - 1);
    
    const { data, error, count } = await query;
    if (error) return res.status(500).json({ error: error.message });
    
    res.json({ services: data, total: count, page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    next(err);
  }
});

// GET /api/services/:id
router.get('/:id', async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('services')
      .select(`*, provider:users(id, name, bio, profile_image, rating, total_reviews, expertise, social_links)`)
      .eq('id', req.params.id)
      .single();
    
    if (error || !data) return res.status(404).json({ error: 'Service not found' });
    
    const { data: reviews } = await supabase
      .from('reviews')
      .select(`*, reviewer:users(name, profile_image)`)
      .eq('service_id', req.params.id)
      .order('created_at', { ascending: false })
      .limit(10);
    
    res.json({ service: data, reviews: reviews || [] });
  } catch (err) {
    next(err);
  }
});

// POST /api/services (providers only)
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { title, description, category, price, duration_minutes, format, tags } = req.body;
    
    if (!title || !description || !category || !price) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const { data, error } = await supabase
      .from('services')
      .insert({
        provider_id: req.user.id,
        title, description, category,
        price: parseFloat(price),
        duration_minutes: duration_minutes || 60,
        format: format || 'video-call',
        tags: tags || []
      })
      .select()
      .single();
    
    if (error) return res.status(500).json({ error: error.message });
    res.status(201).json({ service: data });
  } catch (err) {
    next(err);
  }
});

export default router;
