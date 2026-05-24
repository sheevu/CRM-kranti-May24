import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from './utils';

interface SectionCardProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function SectionCard({
  title,
  subtitle,
  icon,
  actions,
  className,
  children,
}: SectionCardProps) {
  return (
    <motion.section
      layout
      className={cn(
        'rounded-[28px] border border-emerald-500/10 bg-white/90 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-emerald-400/10 dark:bg-slate-950/80',
        className,
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {icon ? (
            <div className="mt-0.5 rounded-2xl bg-emerald-500/10 p-2 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
              {icon}
            </div>
          ) : null}
          <div>
            <h3 className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-white">
              {title}
            </h3>
            {subtitle ? (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
            ) : null}
          </div>
        </div>
        {actions ? <div className="shrink-0">{actions}</div> : null}
      </div>
      {children}
    </motion.section>
  );
}

