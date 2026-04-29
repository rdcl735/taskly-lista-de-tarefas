import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

export function Analytics() {
  const { user } = useAuth();
  const { tasks, loading } = useTasks();

  if (!user) return <Navigate to="/login" replace />;

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 relative z-10 transition-colors duration-300">
      <header className="mb-10">
        <h1 className="text-4xl mb-2 text-primary font-bold font-heading">Análises</h1>
        <p className="text-secondary text-lg font-medium">
          Acompanhe sua produtividade geral.
        </p>
      </header>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-primary animate-spin opacity-50" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-surface border border-border rounded-3xl p-6 flex flex-col justify-center shadow-float dark:shadow-float-dark transition-all">
              <span className="text-secondary text-sm font-bold uppercase tracking-wider mb-2">Total de Tarefas</span>
              <span className="text-4xl font-heading font-bold text-primary">{total}</span>
            </div>
            <div className="bg-surface border border-border rounded-3xl p-6 flex flex-col justify-center shadow-float dark:shadow-float-dark transition-all">
              <span className="text-secondary text-sm font-bold uppercase tracking-wider mb-2">Concluídas</span>
              <span className="text-4xl font-heading font-bold text-green-500">{completed}</span>
            </div>
            <div className="bg-surface border border-border rounded-3xl p-6 flex flex-col justify-center shadow-float dark:shadow-float-dark transition-all">
              <span className="text-secondary text-sm font-bold uppercase tracking-wider mb-2">Pendentes</span>
              <span className="text-4xl font-heading font-bold text-blue-500">{pending}</span>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-3xl p-8 shadow-float dark:shadow-float-dark transition-all">
            <h3 className="text-xl font-bold text-primary mb-6">Taxa de Conclusão</h3>
            <div className="w-full h-4 bg-background rounded-full overflow-hidden border border-border">
              <div 
                className="h-full bg-primary transition-all duration-1000 ease-out"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            <p className="mt-4 text-right text-primary font-bold text-lg">{completionRate}%</p>
          </div>
        </>
      )}
    </div>
  );
}
