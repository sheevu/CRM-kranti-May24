import { motion } from 'framer-motion';
import type { SidebarTheme } from '../../sidebar/types';
import { cn } from './utils';
import { ChatBubbleIcon, ChevronLeftIcon, ChevronRightIcon, MoonIcon, SunIcon } from './icons';

interface SidebarHeaderProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  theme: SidebarTheme;
  onToggleTheme: () => void;
}

export function SidebarHeader({
  isCollapsed,
  onToggleCollapse,
  theme,
  onToggleTheme,
}: SidebarHeaderProps) {
  return (
    <motion.header
      layout
      className={cn(
        'sticky top-0 z-20 border-b px-4 py-4 backdrop-blur-xl',
        theme === 'dark'
          ? 'border-white/10 bg-slate-950/80'
          : 'border-slate-200 bg-white/90',
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/25">
          <ChatBubbleIcon className="h-6 w-6" />
        </div>
        {!isCollapsed ? (
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className={cn('truncate text-[15px] font-semibold tracking-tight', theme === 'dark' ? 'text-white' : 'text-slate-900')}>
                Sudarshan AI Munshi
              </h2>
              <span className={cn(
                'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]',
                theme === 'dark'
                  ? 'bg-emerald-400/15 text-emerald-300'
                  : 'bg-emerald-500/10 text-emerald-700',
              )}>
                Live
              </span>
            </div>
            <p className={cn('mt-1 text-xs', theme === 'dark' ? 'text-slate-400' : 'text-slate-600')}>
              WhatsApp CRM • Hinglish mode
            </p>
          </div>
        ) : null}
        <button
          type="button"
          aria-label={isCollapsed ? 'Open sidebar' : 'Collapse sidebar'}
          onClick={onToggleCollapse}
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-2xl border transition',
            theme === 'dark'
              ? 'border-white/10 bg-white/5 text-white hover:bg-white/10'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100',
          )}
        >
          {isCollapsed ? (
            <ChevronLeftIcon className="h-5 w-5" />
          ) : (
            <ChevronRightIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {!isCollapsed ? (
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className={cn(
            'rounded-2xl border px-3 py-2 text-xs',
            theme === 'dark'
              ? 'border-white/10 bg-white/5 text-slate-300'
              : 'border-slate-200 bg-slate-50 text-slate-600',
          )}>
            <span className={cn('font-semibold', theme === 'dark' ? 'text-white' : 'text-slate-900')}>
              Customer Inbox
            </span>
            <span className={cn('mx-2', theme === 'dark' ? 'text-slate-500' : 'text-slate-400')}>•</span>
            <span>Lead tracking + follow-up</span>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-2xl border transition',
              theme === 'dark'
                ? 'border-white/10 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/15'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100',
            )}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
        </div>
      ) : (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onToggleTheme}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-2xl border transition',
              theme === 'dark'
                ? 'border-white/10 bg-white/5 text-white hover:bg-white/10'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100',
            )}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
        </div>
      )}
    </motion.header>
  );
}
