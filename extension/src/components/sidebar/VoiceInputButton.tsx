import { motion } from 'framer-motion';
import { MicIcon } from './icons';

interface VoiceInputButtonProps {
  isListening: boolean;
  onToggle: () => void;
  compact?: boolean;
}

export function VoiceInputButton({ isListening, onToggle, compact = false }: VoiceInputButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
      className={`flex w-full items-center rounded-[24px] border border-emerald-500/15 bg-emerald-500/10 px-4 py-4 text-left transition hover:bg-emerald-500/15 dark:border-emerald-400/15 dark:bg-emerald-400/10 ${compact ? 'justify-center gap-0' : 'justify-between gap-3'}`}
    >
      <div className={`flex items-center ${compact ? 'justify-center gap-0' : 'gap-3'}`}>
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/25">
          <MicIcon className="h-5 w-5" />
        </span>
        {!compact ? (
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Voice Input</p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {isListening ? 'Sun raha hoon... बोलो' : 'Tap karke bolkar note bhejo'}
            </p>
          </div>
        ) : null}
      </div>
      {!compact ? (
        <div className="flex items-center gap-2">
          <span
            className={`h-2.5 w-2.5 rounded-full ${isListening ? 'bg-emerald-500 shadow-[0_0_0_6px_rgba(16,185,129,0.15)]' : 'bg-slate-400 dark:bg-slate-500'}`}
          />
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            {isListening ? 'Recording' : 'Ready'}
          </span>
        </div>
      ) : (
        <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
          {isListening ? 'On' : 'Voice'}
        </span>
      )}
    </motion.button>
  );
}
