import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckSquare, Loader2 } from 'lucide-react';

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await register(name, email, password);
      // O Supabase pode exigir confirmação de e-mail.
      // Se a sessão não for criada imediatamente, avisamos o usuário.
      setError('Conta criada! Verifique seu e-mail para confirmar o cadastro antes de entrar.');
    } catch (err) {
      setError(err.message || 'Erro ao criar conta.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-surface border border-border p-8 rounded-3xl shadow-float dark:shadow-float-dark transition-all">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-primary text-background p-2 rounded-xl shadow-sm">
            <CheckSquare size={24} />
          </div>
          <span className="font-heading font-bold text-2xl text-primary tracking-tight">Taskly</span>
        </div>
        
        <h2 className="text-xl font-bold text-center text-primary mb-6">
          Crie sua conta
        </h2>

        {error && (
          <div className={`mb-4 p-3 text-sm rounded-xl border text-center font-medium ${
            error.includes('Verifique') ? 'text-green-600 bg-green-500/10 border-green-500/20' : 'text-red-500 bg-red-500/10 border-red-500/20'
          }`}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Seu nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-border rounded-xl text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium"
            required
            disabled={isSubmitting}
          />
          <input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-border rounded-xl text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium"
            required
            disabled={isSubmitting}
          />
          <input
            type="password"
            placeholder="Crie uma senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-border rounded-xl text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium"
            required
            minLength={6}
            disabled={isSubmitting}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-primary text-background font-bold rounded-xl hover:opacity-90 active:scale-[0.98] transition-all mt-2 shadow-sm flex items-center justify-center gap-2"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Cadastrar'}
          </button>
        </form>

        <p className="mt-6 text-center text-secondary text-sm">
          Já possui conta?{' '}
          <Link to="/login" className="font-bold text-primary hover:underline">
            Entre aqui
          </Link>
        </p>
      </div>
    </div>
  );
}
