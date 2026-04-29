import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
  isToday,
  isSameMonth,
  isSameDay,
  parseISO,
  getDay,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Filter,
  Circle,
} from 'lucide-react';

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

const categoryDot = {
  work: 'bg-tag-work',
  personal: 'bg-tag-personal',
  study: 'bg-tag-study',
};

const priorityRing = {
  high: 'ring-priority-high/60',
  medium: 'ring-priority-medium/60',
  low: 'ring-priority-low/60',
};

export function CalendarGrid({ tasks = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [direction, setDirection] = useState(0); // -1 = prev, 1 = next
  const [filterEventsOnly, setFilterEventsOnly] = useState(false);

  // --- Derived data ---
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);

  // Grid: always start on Sunday, end on Saturday
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const gridEndBase = endOfWeek(monthEnd, { weekStartsOn: 0 });

  // When expanded, show one extra week (next month preview)
  const gridEnd = expanded
    ? endOfWeek(addMonths(monthStart, 1), { weekStartsOn: 0 })
    : gridEndBase;

  const allDays = useMemo(
    () => eachDayOfInterval({ start: gridStart, end: gridEnd }),
    [gridStart.getTime(), gridEnd.getTime()]
  );

  // Map tasks by date string for O(1) lookup
  const tasksByDate = useMemo(() => {
    const map = {};
    tasks.forEach((t) => {
      if (!t.dueDate) return;
      try {
        const key = format(parseISO(t.dueDate), 'yyyy-MM-dd');
        if (!map[key]) map[key] = [];
        map[key].push(t);
      } catch {
        // ignore invalid dates
      }
    });
    return map;
  }, [tasks]);

  // Selected day's tasks
  const selectedDayTasks = useMemo(() => {
    if (!selectedDate) return [];
    const key = format(selectedDate, 'yyyy-MM-dd');
    return tasksByDate[key] || [];
  }, [selectedDate, tasksByDate]);

  // Filter: days with events
  const filteredDays = filterEventsOnly
    ? allDays.filter((d) => {
        const key = format(d, 'yyyy-MM-dd');
        return (tasksByDate[key] || []).length > 0;
      })
    : allDays;

  // --- Handlers ---
  const goNextMonth = () => {
    setDirection(1);
    setCurrentDate((prev) => addMonths(prev, 1));
    setSelectedDate(null);
  };

  const goPrevMonth = () => {
    setDirection(-1);
    setCurrentDate((prev) => subMonths(prev, 1));
    setSelectedDate(null);
  };

  const goToday = () => {
    setDirection(0);
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  const handleDayClick = (date) => {
    setSelectedDate((prev) => (prev && isSameDay(prev, date) ? null : date));
  };

  // --- Animation variants ---
  const monthVariants = {
    enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  // --- Render ---
  return (
    <div className="w-full space-y-6">
      {/* ───── Header: Month name + navigation ───── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={goPrevMonth}
            className="p-2 rounded-xl text-secondary hover:text-primary hover:bg-surface transition-all active:scale-90"
            aria-label="Mês anterior"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.h2
              key={format(currentDate, 'yyyy-MM')}
              custom={direction}
              variants={monthVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="text-xl md:text-2xl font-heading font-bold text-primary capitalize select-none min-w-[180px] text-center"
            >
              {format(currentDate, 'MMMM yyyy', { locale: ptBR })}
            </motion.h2>
          </AnimatePresence>

          <button
            onClick={goNextMonth}
            className="p-2 rounded-xl text-secondary hover:text-primary hover:bg-surface transition-all active:scale-90"
            aria-label="Próximo mês"
          >
            <ChevronRight size={20} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Filter toggle */}
          <button
            onClick={() => setFilterEventsOnly((p) => !p)}
            className={`p-2 rounded-xl transition-all active:scale-90 ${
              filterEventsOnly
                ? 'bg-primary text-background'
                : 'text-secondary hover:text-primary hover:bg-surface'
            }`}
            aria-label="Filtrar dias com eventos"
            title="Filtrar dias com eventos"
          >
            <Filter size={18} strokeWidth={2} />
          </button>

          {/* Today button */}
          <button
            onClick={goToday}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-secondary hover:text-primary hover:bg-surface border border-border/50 transition-all active:scale-95"
          >
            <CalendarDays size={16} strokeWidth={2.5} />
            Hoje
          </button>
        </div>
      </div>

      {/* ───── Weekday headers ───── */}
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((day, i) => (
          <div
            key={i}
            className="text-center text-xs font-bold text-secondary/70 tracking-widest uppercase py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* ───── Day grid (animated) ───── */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={format(currentDate, 'yyyy-MM') + (expanded ? '-exp' : '')}
          custom={direction}
          variants={monthVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="grid grid-cols-7 gap-1"
        >
          {(filterEventsOnly ? filteredDays : allDays).map((date) => {
            const inCurrentMonth = isSameMonth(date, currentDate);
            const today = isToday(date);
            const key = format(date, 'yyyy-MM-dd');
            const dayTasks = tasksByDate[key] || [];
            const isSelected = selectedDate && isSameDay(date, selectedDate);
            const hasTasks = dayTasks.length > 0;

            // Near end of month? Highlight next month days with subtle accent
            const isNextMonthPreview =
              !inCurrentMonth &&
              date > monthEnd;

            return (
              <button
                key={key}
                onClick={() => handleDayClick(date)}
                className={`
                  relative flex flex-col items-center justify-start gap-1
                  aspect-square rounded-2xl transition-all duration-200 cursor-pointer
                  border text-sm font-semibold
                  ${
                    isSelected
                      ? 'bg-primary text-background border-primary ring-2 ring-primary/20 scale-[1.02]'
                      : today
                      ? 'bg-surface text-primary border-secondary/30 ring-1 ring-secondary/20'
                      : inCurrentMonth
                      ? 'bg-transparent text-primary border-transparent hover:bg-surface hover:border-border/50'
                      : isNextMonthPreview
                      ? 'bg-transparent text-secondary/40 border-transparent hover:bg-surface/50 hover:text-secondary/70'
                      : 'bg-transparent text-secondary/30 border-transparent hover:bg-surface/50 hover:text-secondary/60'
                  }
                  active:scale-95
                `}
              >
                <span className="mt-2 md:mt-3 text-[13px] md:text-sm leading-none">
                  {format(date, 'd')}
                </span>

                {/* Task indicators (dots) */}
                {hasTasks && (
                  <div className="flex items-center justify-center gap-[3px] mt-0.5">
                    {dayTasks.slice(0, 3).map((t, i) => (
                      <span
                        key={i}
                        className={`block w-[5px] h-[5px] rounded-full ${
                          isSelected
                            ? 'bg-background'
                            : categoryDot[t.category] || 'bg-secondary'
                        } transition-colors`}
                      />
                    ))}
                    {dayTasks.length > 3 && (
                      <span
                        className={`text-[8px] font-black ${
                          isSelected ? 'text-background/80' : 'text-secondary'
                        }`}
                      >
                        +{dayTasks.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* ───── Expand / Collapse ───── */}
      <div className="flex items-center justify-center">
        <button
          onClick={() => setExpanded((p) => !p)}
          className="flex items-center gap-1.5 px-5 py-2 rounded-2xl text-xs font-bold text-secondary hover:text-primary hover:bg-surface border border-border/30 transition-all active:scale-95"
        >
          {expanded ? (
            <>
              <ChevronUp size={14} strokeWidth={2.5} /> Recolher
            </>
          ) : (
            <>
              <ChevronDown size={14} strokeWidth={2.5} /> Expandir próximo mês
            </>
          )}
        </button>
      </div>

      {/* ───── Selected day detail panel ───── */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: 10, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="bg-surface border border-border/50 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-primary capitalize">
                  {format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR })}
                </h3>
                <span className="text-xs font-bold text-secondary bg-border/30 px-3 py-1 rounded-full">
                  {selectedDayTasks.length}{' '}
                  {selectedDayTasks.length === 1 ? 'tarefa' : 'tarefas'}
                </span>
              </div>

              {selectedDayTasks.length === 0 ? (
                <p className="text-secondary text-sm py-4 text-center opacity-70">
                  Nenhuma tarefa agendada para este dia.
                </p>
              ) : (
                <div className="space-y-2">
                  {selectedDayTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`flex items-center gap-3 p-3 rounded-2xl border border-border/30 bg-background/50 transition-all hover:bg-background ${
                        task.completed ? 'opacity-50' : ''
                      }`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          categoryDot[task.category] || 'bg-secondary'
                        }`}
                      />
                      <span
                        className={`flex-1 text-sm font-medium truncate ${
                          task.completed
                            ? 'line-through text-secondary'
                            : 'text-primary'
                        }`}
                      >
                        {task.title}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          task.priority === 'high'
                            ? 'bg-priority-high'
                            : task.priority === 'medium'
                            ? 'bg-priority-medium'
                            : 'bg-priority-low'
                        } opacity-70`}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
