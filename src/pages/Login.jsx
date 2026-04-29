import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckSquare, Loader2 } from 'lucide-react';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    try {
      await login(email, password);
      navigate('/tasks');
    } catch (err) {
      setError(err.message || 'Erro ao realizar login. Verifique suas credenciais.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-background transition-colors duration-300">
      <div className="w-full max-w-md bg-surface border border-border/50 p-10 rounded-[2.5rem] shadow-2xl dark:shadow-black/50 transition-all">
        <div className="flex flex-col items-center gap-2 mb-10">
          <div className="bg-primary text-background p-3 rounded-2xl shadow-xl">
            <CheckSquare size={32} strokeWidth={2.5} />
          </div>
          <h1 className="font-heading font-black text-3xl text-primary tracking-tighter mt-2">Taskly</h1>
        </div>
        
        <h2 className="text-xl font-bold text-center text-primary mb-8 opacity-80 uppercase tracking-widest text-xs">
          Bem-vindo de volta
        </h2>

        {error && (
          <div className="mb-6 p-4 text-sm text-red-500 bg-red-500/10 rounded-2xl border border-red-500/20 text-center font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-secondary ml-4">E-mail</label>
            <input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 bg-background border border-border rounded-2xl text-primary outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/5 transition-all font-medium"
              required
              disabled={isSubmitting}
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-secondary ml-4">Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-background border border-border rounded-2xl text-primary outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/5 transition-all font-medium"
              required
              disabled={isSubmitting}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-primary text-background font-black rounded-2xl hover:opacity-90 active:scale-[0.97] transition-all mt-4 shadow-xl flex items-center justify-center gap-2 text-lg"
          >
            {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Entrar'}
          </button>
        </form>

        <p className="mt-10 text-center text-secondary text-sm font-medium">
          Ainda não tem conta?{' '}
          <Link to="/register" className="font-black text-primary hover:underline decoration-2 underline-offset-4">
            Crie sua conta gratuita
          </Link>
        </p>
      </div>
    </div>
  );
}
