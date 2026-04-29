import { motion } from 'framer-motion';

const filters = [
  { id: 'all', label: 'Todas' },
  { id: 'pending', label: 'Pendentes' },
  { id: 'completed', label: 'Concluídas' },
];

export function FilterBar({ currentFilter, setFilter }) {
  return (
    <div className="flex items-center gap-1 mb-6 bg-surface/50 p-1 rounded-2xl w-fit border border-border/50">
      {filters.map((filter) => {
        const isActive = currentFilter === filter.id;
        return (
          <button
            key={filter.id}
            onClick={() => setFilter(filter.id)}
            className={`relative px-5 py-2 text-sm font-semibold rounded-[12px] transition-colors duration-300 ${
              isActive 
                ? 'text-surface' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="filter-active"
                className="absolute inset-0 bg-primary rounded-[12px]"
                initial={false}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}
