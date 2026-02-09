import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function AuthCallback() {
  const hasProcessed = useRef(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { processSession } = useAuth();

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const hash = location.hash || window.location.hash;
    const params = new URLSearchParams(hash.replace('#', ''));
    const sessionId = params.get('session_id');

    if (sessionId) {
      processSession(sessionId).then((user) => {
        if (user) {
          navigate('/admin', { replace: true, state: { user } });
        } else {
          navigate('/admin/login', { replace: true });
        }
      });
    } else {
      navigate('/admin/login', { replace: true });
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#FAF7F2' }}>
      <div className="text-center">
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin mx-auto mb-4" style={{ borderColor: '#C9A96E', borderTopColor: 'transparent' }} />
        <p className="text-sm font-light" style={{ color: '#6B6B6B' }}>Autenticando...</p>
      </div>
    </div>
  );
}
