import { SectionCard } from './SectionCard';
import { ReceiptIcon } from './icons';
import { formatCurrency } from './utils';
import type { OutstandingBalance } from '../../sidebar/types';

interface OutstandingCardProps {
  outstanding: OutstandingBalance;
}

export function OutstandingCard({ outstanding }: OutstandingCardProps) {
  return (
    <SectionCard
      title="Outstanding Amount"
      subtitle="Baki payment ka quick snapshot"
      icon={<ReceiptIcon className="h-4 w-4" />}
    >
      <div className="rounded-[24px] bg-gradient-to-br from-emerald-500 to-emerald-700 p-4 text-white shadow-lg shadow-emerald-500/20">
        <p className="text-xs/5 uppercase tracking-[0.2em] text-emerald-50/80">Total Baki</p>
        <p className="mt-2 text-3xl font-semibold tracking-tight">{formatCurrency(outstanding.amount, outstanding.currency)}</p>
        <div className="mt-3 flex items-center justify-between gap-3 text-sm text-emerald-50/90">
          <span>{outstanding.dueLabel}</span>
          <span>{outstanding.lastInvoiceLabel}</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
          <p className="text-slate-500 dark:text-slate-400">Reminder</p>
          <p className="mt-1 font-medium text-slate-900 dark:text-white">Aaj follow-up bhejo</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
          <p className="text-slate-500 dark:text-slate-400">Status</p>
          <p className="mt-1 font-medium text-slate-900 dark:text-white">Collection ready</p>
        </div>
      </div>
    </SectionCard>
  );
}

