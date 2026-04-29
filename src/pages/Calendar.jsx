import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { CalendarGrid } from '../components/CalendarGrid';

export function Calendar() {
  const { user } = useAuth();
  const { tasks, loading } = useTasks();

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 relative z-10 transition-colors duration-300">
      <header className="mb-10 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl mb-2 text-primary font-bold font-heading tracking-tight">
          Calendário
        </h1>
        <p className="text-secondary text-lg font-medium opacity-80">
          Visualize e organize seus prazos.
        </p>
      </header>

      {loading ? (
        <div className="flex items-center justify-center py-28">
          <Loader2 className="w-10 h-10 text-primary animate-spin opacity-30" />
        </div>
      ) : (
        <CalendarGrid tasks={tasks} />
      )}
    </div>
  );
}
