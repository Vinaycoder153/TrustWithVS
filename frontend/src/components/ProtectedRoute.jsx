import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import PremiumGate from './PremiumGate';

export default function ProtectedRoute({ children, requiresPremium = false }) {
  const { user, subscription } = useAuthStore();

  if (!user) return <Navigate to="/login" replace />;
  if (requiresPremium && subscription !== 'premium') return <PremiumGate />;

  return children;
}
