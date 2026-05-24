import { motion } from 'framer-motion';
import { ReceiptIcon } from './icons';

interface QuickInvoiceButtonProps {
  onClick: () => void;
  compact?: boolean;
}

export function QuickInvoiceButton({ onClick, compact = false }: QuickInvoiceButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex w-full items-center rounded-[24px] bg-slate-950 px-4 py-4 text-left text-white shadow-lg shadow-slate-950/20 transition hover:bg-slate-900 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 ${compact ? 'justify-center gap-0' : 'justify-between gap-3'}`}
    >
      <div className={`flex items-center ${compact ? 'justify-center gap-0' : 'gap-3'}`}>
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white dark:bg-emerald-500 dark:text-white">
          <ReceiptIcon className="h-5 w-5" />
        </span>
        {!compact ? (
          <div>
            <p className="text-sm font-semibold">Quick Invoice</p>
            <p className="mt-1 text-xs text-white/70 dark:text-slate-600">Ek click mein invoice draft banao</p>
          </div>
        ) : null}
      </div>
      {!compact ? (
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white dark:bg-emerald-500/10 dark:text-emerald-700">
          New
        </span>
      ) : (
        <span className="ml-2 rounded-full bg-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white dark:bg-emerald-500/10 dark:text-emerald-700">
          Bill
        </span>
      )}
    </motion.button>
  );
}
