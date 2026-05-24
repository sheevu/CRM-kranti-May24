import { motion } from 'framer-motion';
import type { ReplySuggestion } from '../../sidebar/types';
import { SparklesIcon } from './icons';
import { SectionCard } from './SectionCard';

interface AiReplySuggestionsProps {
  suggestions: ReplySuggestion[];
  onUseSuggestion: (suggestion: ReplySuggestion) => void;
  onCopySuggestion: (suggestion: ReplySuggestion) => void;
}

export function AiReplySuggestions({
  suggestions,
  onUseSuggestion,
  onCopySuggestion,
}: AiReplySuggestionsProps) {
  return (
    <SectionCard
      title="AI Reply Suggestions"
      subtitle="Ready-to-send Hinglish responses"
      icon={<SparklesIcon className="h-4 w-4" />}
    >
      <div className="space-y-2">
        {suggestions.map((suggestion) => (
          <motion.article
            key={suggestion.id}
            layout
            className="rounded-[22px] border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{suggestion.title}</p>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                    {suggestion.tone}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{suggestion.message}</p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onUseSuggestion(suggestion)}
                className="rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-600"
              >
                Use Reply
              </button>
              <button
                type="button"
                onClick={() => onCopySuggestion(suggestion)}
                className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/10"
              >
                Copy
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionCard>
  );
}

