import { useState } from 'react';
import { Plus, Tag, AlertCircle } from 'lucide-react';
import DatePicker from 'react-datepicker';
import { ptBR } from 'date-fns/locale';
import 'react-datepicker/dist/react-datepicker.css';

export function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState(null);
  const [category, setCategory] = useState('work');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title,
      dueDate: dueDate ? dueDate.toISOString() : null,
      category,
      priority,
    });

    setTitle('');
    setDueDate(null);
    setCategory('work');
    setPriority('medium');
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="bg-surface rounded-[24px] p-2 flex flex-col sm:flex-row items-center gap-3 border border-border focus-within:border-secondary/50 focus-within:ring-1 focus-within:ring-secondary/20 transition-all duration-300"
    >
      <input
        type="text"
        placeholder="O que você precisa fazer?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 w-full px-4 py-3 text-base text-primary placeholder:text-secondary/60 border-none outline-none focus:ring-0 bg-transparent"
      />
      
      <div className="flex items-center gap-2 pl-2 sm:pl-0 pr-2 w-full sm:w-auto justify-end">
        {/* Controles Ocultos/Compactos */}
        <div className="flex items-center gap-1">
          {/* Categoria */}
          <div className="relative group flex items-center justify-center w-10 h-10 rounded-full hover:bg-border transition-colors cursor-pointer text-secondary hover:text-primary">
            <Tag size={18} />
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
              title="Categoria"
            >
              <option value="work">Trabalho</option>
              <option value="personal">Pessoal</option>
              <option value="study">Estudo</option>
            </select>
          </div>

          {/* Prioridade */}
          <div className="relative group flex items-center justify-center w-10 h-10 rounded-full hover:bg-border transition-colors cursor-pointer text-secondary hover:text-primary">
            <AlertCircle size={18} />
            <select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
              title="Prioridade"
            >
              <option value="low">Baixa</option>
              <option value="medium">Média</option>
              <option value="high">Alta</option>
            </select>
          </div>

          {/* Date Picker */}
          <div className="relative flex items-center justify-center group w-32 h-10 rounded-full hover:bg-border transition-colors cursor-pointer text-secondary hover:text-primary">
            <DatePicker
              selected={dueDate}
              onChange={(date) => setDueDate(date)}
              dateFormat="dd/MM"
              locale={ptBR}
              placeholderText="Data..."
              className="bg-transparent text-center text-sm font-semibold text-primary outline-none cursor-pointer w-full placeholder:text-secondary/80"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!title.trim()}
          className="flex items-center justify-center w-10 h-10 bg-primary text-background rounded-full hover:opacity-90 active:scale-95 transition-all disabled:opacity-30 disabled:cursor-not-allowed ml-2"
          aria-label="Adicionar tarefa"
        >
          <Plus size={20} strokeWidth={2.5} />
        </button>
      </div>
    </form>
  );
}
