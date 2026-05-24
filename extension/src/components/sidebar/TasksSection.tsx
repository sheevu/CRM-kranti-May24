import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { TaskItem } from '../../sidebar/types';
import { CheckIcon, PlusIcon } from './icons';
import { SectionCard } from './SectionCard';
import { cn } from './utils';

interface TasksSectionProps {
  tasks: TaskItem[];
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const priorityStyles: Record<TaskItem['priority'], string> = {
  High: 'bg-rose-500/10 text-rose-700 dark:text-rose-300',
  Medium: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
  Low: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
};

export function TasksSection({ tasks, onAddTask, onToggleTask, onDeleteTask }: TasksSectionProps) {
  const [draft, setDraft] = useState('');

  const canSubmit = useMemo(() => draft.trim().length > 0, [draft]);

  const handleSubmit = () => {
    const value = draft.trim();
    if (!value) return;
    onAddTask(value);
    setDraft('');
  };

  return (
    <SectionCard
      title="Tasks Section"
      subtitle="Follow-up aur action items"
      icon={<CheckIcon className="h-4 w-4" />}
      actions={
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
        >
          Add
        </button>
      }
    >
      <div className="space-y-3">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              handleSubmit();
            }
          }}
          placeholder="Naya task: call back, invoice, reminder..."
          className="w-full rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-white/10"
        />

        <div className="space-y-2">
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              className="rounded-[22px] border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  className={cn(
                    'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition',
                    task.status === 'Done'
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : 'border-slate-300 bg-transparent text-transparent hover:border-emerald-400 dark:border-white/20',
                  )}
                  aria-label={`Mark ${task.title} as done`}
                >
                  <CheckIcon className="h-3.5 w-3.5" />
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p
                        className={cn(
                          'text-sm font-medium text-slate-900 dark:text-white',
                          task.status === 'Done' && 'line-through opacity-60',
                        )}
                      >
                        {task.title}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        Due {task.dueLabel} • {task.status}
                      </p>
                    </div>
                    <div className={cn('rounded-full px-2.5 py-1 text-[11px] font-semibold', priorityStyles[task.priority])}>
                      {task.priority}
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      className="rounded-full px-2 py-1 text-[11px] font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

