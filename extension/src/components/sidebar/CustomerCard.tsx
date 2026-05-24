import { motion } from 'framer-motion';
import type { CustomerProfile } from '../../sidebar/types';
import { ChatBubbleIcon } from './icons';
import { SectionCard } from './SectionCard';

interface CustomerCardProps {
  customer: CustomerProfile;
}

export function CustomerCard({ customer }: CustomerCardProps) {
  return (
    <SectionCard
      title="Customer Card"
      subtitle="Client profile aur relationship snapshot"
      icon={<ChatBubbleIcon className="h-4 w-4" />}
    >
      <div className="space-y-4">
        <motion.div layout className="flex items-start justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">{customer.name}</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{customer.company}</p>
          </div>
          <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            {customer.stage}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
            <p className="mt-1 font-medium text-slate-900 dark:text-white">{customer.phone}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
            <p className="text-xs text-slate-500 dark:text-slate-400">City</p>
            <p className="mt-1 font-medium text-slate-900 dark:text-white">{customer.city}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Language</p>
            <p className="mt-1 font-medium text-slate-900 dark:text-white">{customer.language}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Last seen</p>
            <p className="mt-1 font-medium text-slate-900 dark:text-white">{customer.lastSeen}</p>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

