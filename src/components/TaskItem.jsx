import { motion } from 'framer-motion';
import { Calendar, Trash2, Check } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const categoryConfig = {
  work: { label: 'TRABALHO', color: 'text-tag-work bg-tag-work/10 border-tag-work/20' },
  personal: { label: 'PESSOAL', color: 'text-tag-personal bg-tag-personal/10 border-tag-personal/20' },
  study: { label: 'ESTUDO', color: 'text-tag-study bg-tag-study/10 border-tag-study/20' },
};

const priorityConfig = {
  high: { label: 'ALTA', color: 'bg-priority-high' },
  medium: { label: 'MÉDIA', color: 'bg-priority-medium' },
  low: { label: 'BAIXA', color: 'bg-priority-low' },
};

export function TaskItem({ task, onToggle, onDelete }) {
  const isCompleted = task.completed;
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: isCompleted ? 0.5 : 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={!isCompleted ? { scale: 1.005 } : {}}
      transition={{ duration: 0.2 }}
      className={`group flex items-center gap-4 p-5 bg-surface rounded-[20px] border transition-all duration-300 ${
        isCompleted 
          ? 'border-transparent bg-surface/30' 
          : 'border-border/50 hover:border-secondary/30 hover:bg-surface/80 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] dark:shadow-none'
      }`}
    >
      <button
        onClick={() => onToggle(task.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-[1.5px] flex items-center justify-center transition-all duration-300 ${
          isCompleted 
            ? 'bg-primary border-primary text-surface' 
            : 'border-secondary/50 text-transparent hover:border-primary'
        }`}
      >
        <Check size={14} strokeWidth={3} className={isCompleted ? 'opacity-100' : 'opacity-0'} />
      </button>

      <div className="flex-1 min-w-0">
        <h3 className={`text-base md:text-lg font-semibold truncate transition-colors duration-300 ${
          isCompleted ? 'text-secondary line-through' : 'text-primary'
        }`}>
          {task.title}
        </h3>
        
        <div className="flex flex-wrap items-center gap-3 mt-1.5 opacity-90">
          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-widest border ${categoryConfig[task.category]?.color}`}>
            {categoryConfig[task.category]?.label}
          </span>
          
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${priorityConfig[task.priority]?.color} opacity-80`} />
            <span className="text-[11px] font-bold tracking-wider text-secondary">
              {priorityConfig[task.priority]?.label}
            </span>
          </div>

          {task.dueDate && (
            <div className="flex items-center gap-1.5 text-secondary">
              <Calendar size={13} strokeWidth={2.5} className="opacity-70" />
              <span className="text-[11px] font-bold tracking-wider">
                {format(parseISO(task.dueDate), "dd MMM", { locale: ptBR })}
              </span>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-2.5 text-secondary hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all focus:opacity-100 active:scale-90"
        aria-label="Excluir tarefa"
      >
        <Trash2 size={18} strokeWidth={2} />
      </button>
    </motion.div>
  );
}
