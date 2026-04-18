import { supabase } from '../server.js';

export const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'Unauthorized: No token provided' });
    
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) return res.status(401).json({ error: 'Unauthorized: Invalid token' });
    
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

export const requirePremium = async (req, res, next) => {
  try {
    const { data: profile, error } = await supabase
      .from('users')
      .select('subscription_tier')
      .eq('id', req.user.id)
      .single();
    
    if (error || profile?.subscription_tier !== 'premium') {
      return res.status(403).json({ error: 'Premium subscription required' });
    }
    next();
  } catch (err) {
    next(err);
  }
};

export const requireAdmin = async (req, res, next) => {
  try {
    const { data: profile, error } = await supabase
      .from('users')
      .select('is_admin')
      .eq('id', req.user.id)
      .single();
    
    if (error || !profile?.is_admin) {
      return res.status(403).json({ error: 'Admin access required' });
    }
    next();
  } catch (err) {
    next(err);
  }
};
