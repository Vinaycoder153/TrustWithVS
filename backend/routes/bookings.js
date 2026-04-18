import { Router } from 'express';
import { supabase } from '../server.js';
import { authenticate, requirePremium } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select(`*, service:services(id, title, category), provider:users!bookings_provider_id_fkey(id, name, profile_image)`)
      .or(`client_id.eq.${req.user.id},provider_id.eq.${req.user.id}`)
      .order('scheduled_at', { ascending: true });
    
    if (error) return res.status(500).json({ error: error.message });
    res.json({ bookings: data || [] });
  } catch (err) {
    next(err);
  }
});

router.post('/', authenticate, requirePremium, async (req, res, next) => {
  try {
    const { service_id, provider_id, scheduled_at, notes } = req.body;
    
    if (!service_id || !provider_id || !scheduled_at) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const { data: service } = await supabase.from('services').select('price').eq('id', service_id).single();
    
    const { data, error } = await supabase
      .from('bookings')
      .insert({
        service_id,
        client_id: req.user.id,
        provider_id,
        scheduled_at,
        notes: notes || '',
        amount: service?.price || 0
      })
      .select()
      .single();
    
    if (error) return res.status(500).json({ error: error.message });
    res.status(201).json({ booking: data });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', authenticate, async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    
    const { data, error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', req.params.id)
      .or(`client_id.eq.${req.user.id},provider_id.eq.${req.user.id}`)
      .select()
      .single();
    
    if (error) return res.status(500).json({ error: error.message });
    if (!data) return res.status(404).json({ error: 'Booking not found or unauthorized' });
    
    res.json({ booking: data });
  } catch (err) {
    next(err);
  }
});

export default router;
