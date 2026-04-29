import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TaskForm } from '../components/TaskForm';
import { FilterBar } from '../components/FilterBar';
import { TaskItem } from '../components/TaskItem';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

export function Tasks() {
  const { user } = useAuth();
  const { tasks, loading, addTask, toggleTaskStatus, deleteTask } = useTasks();
  const [filter, setFilter] = useState('all');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const userName = user.user_metadata?.name || user.email.split('@')[0];

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 relative z-10 transition-colors duration-300">
      <header className="mb-12 text-center md:text-left">
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl mb-3 text-primary font-bold font-heading tracking-tight"
        >
          Olá, {userName.split(' ')[0]}.
        </motion.h1>
        <p className="text-secondary text-lg md:text-xl font-medium opacity-80">
          {loading ? (
            'Carregando suas tarefas...'
          ) : (
            <>
              Você tem <span className="text-primary font-bold">{tasks.filter(t => !t.completed).length}</span> tarefas pendentes para hoje.
            </>
          )}
        </p>
      </header>

      <div className="space-y-12">
        <section>
          <TaskForm onAddTask={addTask} />
        </section>

        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-2xl text-primary font-heading font-bold">Suas Tarefas</h2>
            <FilterBar currentFilter={filter} setFilter={setFilter} />
          </div>

          <div className="flex flex-col gap-4 pb-20">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-10 h-10 text-primary animate-spin opacity-30" />
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {filteredTasks.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20 text-secondary bg-surface/50 rounded-3xl border border-border border-dashed shadow-sm"
                  >
                    <p className="text-lg font-medium">Nenhuma tarefa por aqui ainda.</p>
                  </motion.div>
                ) : (
                  filteredTasks.map(task => (
                    <TaskItem 
                      key={task.id} 
                      task={task} 
                      onToggle={toggleTaskStatus} 
                      onDelete={deleteTask} 
                    />
                  ))
                )}
              </AnimatePresence>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
