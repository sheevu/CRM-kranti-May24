import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { NoteItem } from '../../sidebar/types';
import { PlusIcon } from './icons';
import { SectionCard } from './SectionCard';

interface NotesSectionProps {
  notes: NoteItem[];
  onAddNote: (text: string) => void;
  onDeleteNote: (id: string) => void;
}

export function NotesSection({ notes, onAddNote, onDeleteNote }: NotesSectionProps) {
  const [draft, setDraft] = useState('');

  const canSubmit = useMemo(() => draft.trim().length > 0, [draft]);

  const handleSubmit = () => {
    const value = draft.trim();
    if (!value) return;
    onAddNote(value);
    setDraft('');
  };

  return (
    <SectionCard
      title="Notes Section"
      subtitle="Short Hinglish notes for quick context"
      icon={<PlusIcon className="h-4 w-4" />}
      actions={
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Save
        </button>
      }
    >
      <div className="space-y-3">
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Yahan note likho, jaise: follow-up kal 11 baje..."
          className="min-h-[92px] w-full rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-white/10"
        />

        <div className="space-y-2">
          {notes.map((note) => (
            <motion.article
              key={note.id}
              layout
              className="rounded-[22px] border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm leading-6 text-slate-800 dark:text-slate-200">{note.text}</p>
                  <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                    {note.author} • {note.createdAt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteNote(note.id)}
                  className="rounded-full px-2 py-1 text-[11px] font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  Remove
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

