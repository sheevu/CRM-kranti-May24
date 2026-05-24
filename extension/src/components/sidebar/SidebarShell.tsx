import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from './utils';
import type { SidebarTheme } from '../../sidebar/types';

interface SidebarShellProps {
  isCollapsed: boolean;
  theme: SidebarTheme;
  children: ReactNode;
}

export function SidebarShell({ isCollapsed, theme, children }: SidebarShellProps) {
  return (
    <motion.aside
      layout
      initial={false}
      animate={{ width: isCollapsed ? 92 : 388 }}
      transition={{ type: 'spring', stiffness: 280, damping: 30 }}
      className={cn(
        'relative h-full overflow-hidden rounded-[34px] border backdrop-blur-2xl',
        theme === 'dark'
          ? 'border-white/10 bg-slate-950 text-white shadow-[0_30px_90px_rgba(2,6,23,0.35)]'
          : 'border-slate-200 bg-white text-slate-900 shadow-[0_30px_90px_rgba(15,23,42,0.14)]',
      )}
    >
      {/* Decorative gradients only; the panel itself stays fully interactive. */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0',
          theme === 'dark'
            ? 'bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.08),transparent_30%)]'
            : 'bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.12),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.06),transparent_30%)]',
        )}
      />
      <div className="relative z-10 flex h-full min-h-0 flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isCollapsed ? 'collapsed' : 'expanded'}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex h-full min-h-0 flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
