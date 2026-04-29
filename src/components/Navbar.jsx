import { CheckSquare, LogOut, BarChart2, Calendar as CalendarIcon, Moon, Sun } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';

export function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  if (!user) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 px-6 py-3 flex items-center justify-between bg-background/80 backdrop-blur-xl border-b border-border/50 transition-all duration-300">
      <Link to="/tasks" className="flex items-center gap-2.5 group">
        <div className="bg-primary text-background p-2 rounded-xl shadow-lg transition-transform group-hover:scale-105 active:scale-95">
          <CheckSquare size={22} strokeWidth={2.5} />
        </div>
        <span className="font-heading font-black text-2xl text-primary tracking-tighter">Taskly</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-secondary font-semibold text-sm">
        <Link to="/tasks" className={`flex items-center gap-2 transition-all hover:text-primary ${isActive('/tasks') ? 'text-primary' : 'opacity-60 hover:opacity-100'}`}>
          <CheckSquare size={18} /> Tarefas
        </Link>
        <Link to="/analytics" className={`flex items-center gap-2 transition-all hover:text-primary ${isActive('/analytics') ? 'text-primary' : 'opacity-60 hover:opacity-100'}`}>
          <BarChart2 size={18} /> Análises
        </Link>
        <Link to="/calendar" className={`flex items-center gap-2 transition-all hover:text-primary ${isActive('/calendar') ? 'text-primary' : 'opacity-60 hover:opacity-100'}`}>
          <CalendarIcon size={18} /> Calendário
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={toggleTheme} 
          className="p-2.5 text-secondary hover:text-primary rounded-2xl transition-all hover:bg-surface border border-transparent hover:border-border shadow-sm active:scale-90"
          aria-label="Alternar tema"
        >
          {theme === 'dark' ? <Sun size={20} strokeWidth={2} /> : <Moon size={20} strokeWidth={2} />}
        </button>
        <button 
          onClick={logout}
          className="flex items-center gap-2 text-secondary hover:text-red-500 transition-all font-bold text-xs uppercase tracking-widest px-4 py-2.5 rounded-2xl hover:bg-red-500/10 active:scale-95"
        >
          <LogOut size={16} strokeWidth={2.5} /> <span className="hidden sm:inline">Sair</span>
        </button>
      </div>
    </nav>
  );
}
