import { Router } from 'express';
import { supabase } from '../server.js';
import { authenticate, requirePremium } from '../middleware/auth.js';

const router = Router();

router.get('/:partnerId', authenticate, requirePremium, async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('messages')
      .select(`*, sender:users!messages_sender_id_fkey(id, name, profile_image)`)
      .or(`and(sender_id.eq.${req.user.id},receiver_id.eq.${req.params.partnerId}),and(sender_id.eq.${req.params.partnerId},receiver_id.eq.${req.user.id})`)
      .order('created_at', { ascending: true });
    
    if (error) return res.status(500).json({ error: error.message });
    
    // Mark as read
    await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('receiver_id', req.user.id)
      .eq('sender_id', req.params.partnerId);
    
    res.json({ messages: data || [] });
  } catch (err) {
    next(err);
  }
});

router.post('/', authenticate, requirePremium, async (req, res, next) => {
  try {
    const { receiver_id, content } = req.body;
    
    if (!receiver_id || !content?.trim()) {
      return res.status(400).json({ error: 'Missing receiver_id or content' });
    }
    
    const { data, error } = await supabase
      .from('messages')
      .insert({
        sender_id: req.user.id,
        receiver_id,
        content: content.trim()
      })
      .select(`*, sender:users!messages_sender_id_fkey(id, name, profile_image)`)
      .single();
    
    if (error) return res.status(500).json({ error: error.message });
    res.status(201).json({ message: data });
  } catch (err) {
    next(err);
  }
});

export default router;
