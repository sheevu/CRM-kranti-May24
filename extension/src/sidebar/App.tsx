import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { initialSidebarData } from './data';
import { emitSidebarEvent } from './events';
import { fetchReplySuggestions, postSidebarEvent, requestQuickInvoice } from './api';
import { loadSidebarSettings, saveSidebarSettings } from './storage';
import type { ReplySuggestion, SidebarTheme } from './types';
import { AiReplySuggestions, CustomerCard, NotesSection, OutstandingCard, QuickInvoiceButton, SidebarHeader, SidebarShell, TasksSection, VoiceInputButton } from '../components/sidebar';
import '../styles/sidebar.css';

interface AppProps {
  onQuickInvoice?: () => void;
  onVoiceToggle?: (isListening: boolean) => void;
  onUseReply?: (suggestion: ReplySuggestion) => void;
}

function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function App({ onQuickInvoice, onVoiceToggle, onUseReply }: AppProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [theme, setTheme] = useState<SidebarTheme>('dark');
  const [isListening, setIsListening] = useState(false);
  const [notes, setNotes] = useState(initialSidebarData.notes);
  const [tasks, setTasks] = useState(initialSidebarData.tasks);
  const [suggestions, setSuggestions] = useState(initialSidebarData.suggestions);
  const [activeSuggestionId, setActiveSuggestionId] = useState<string | null>(null);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [voiceStatus, setVoiceStatus] = useState<'idle' | 'listening' | 'unsupported'>('idle');
  const [isHydrated, setIsHydrated] = useState(false);
  const recognitionRef = useRef<any>(null);
  const customer = initialSidebarData.customer;

  useEffect(() => {
    let cancelled = false;

    // Restore the last-known sidebar preferences when the extension mounts.
    loadSidebarSettings().then((settings) => {
      if (cancelled) return;
      setTheme(settings.theme);
      setIsCollapsed(settings.isCollapsed);
      setIsHydrated(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetchReplySuggestions(customer).then((nextSuggestions) => {
      if (cancelled) return;
      setSuggestions(nextSuggestions);
    });

    return () => {
      cancelled = true;
    };
  }, [customer]);

  useEffect(() => {
    if (!isHydrated) return;
    void saveSidebarSettings({ theme, isCollapsed });
  }, [isCollapsed, isHydrated, theme]);

  const themeClassName = useMemo(() => (theme === 'dark' ? 'dark' : ''), [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleToggleCollapse = useCallback(() => {
    setIsCollapsed((current) => !current);
  }, []);

  const handleAddNote = useCallback((text: string) => {
    setNotes((current) => [
      {
        id: createId('note'),
        text,
        createdAt: 'Just now',
        author: 'You',
      },
      ...current,
    ]);
    emitSidebarEvent('sudarshan:note-added', { text });
    void postSidebarEvent('sudarshan:note-added', { text, customer });
    setBannerMessage('Note saved.');
  }, [customer]);

  const handleDeleteNote = useCallback((id: string) => {
    setNotes((current) => current.filter((note) => note.id !== id));
  }, []);

  const handleAddTask = useCallback((title: string) => {
    setTasks((current) => [
      {
        id: createId('task'),
        title,
        dueLabel: 'Today',
        status: 'Open',
        priority: 'Medium',
      },
      ...current,
    ]);
    emitSidebarEvent('sudarshan:task-added', { title });
    void postSidebarEvent('sudarshan:task-added', { title, customer });
    setBannerMessage('Task added.');
  }, [customer]);

  const handleToggleTask = useCallback((id: string) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'Done' ? 'Open' : 'Done',
            }
          : task,
      ),
    );
  }, []);

  const handleDeleteTask = useCallback((id: string) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  }, []);

  const handleUseReply = useCallback(
    (suggestion: ReplySuggestion) => {
      setActiveSuggestionId(suggestion.id);
      emitSidebarEvent('sudarshan:reply-used', suggestion);
      void postSidebarEvent('sudarshan:reply-used', { suggestion, customer });
      setBannerMessage('Reply selected.');
      onUseReply?.(suggestion);
    },
    [customer, onUseReply],
  );

  const handleCopyReply = useCallback(async (suggestion: ReplySuggestion) => {
    try {
      await navigator.clipboard.writeText(suggestion.message);
    } catch {
      // Fallback is intentionally silent for extension environments with blocked clipboard access.
    }
  }, []);

  const handleQuickInvoice = useCallback(() => {
    emitSidebarEvent('sudarshan:quick-invoice', { source: 'sidebar' });
    void postSidebarEvent('sudarshan:quick-invoice', { customer });
    void requestQuickInvoice(customer).then((draft) => {
      if (!draft) {
        setBannerMessage('Invoice draft requested.');
        return;
      }
      setBannerMessage(`Invoice ${draft.invoiceNumber} ready for ${draft.customerName}.`);
    });
    onQuickInvoice?.();
  }, [customer, onQuickInvoice]);

  const handleToggleVoice = useCallback(() => {
    const maybeWindow = window as Window & {
      SpeechRecognition?: new () => any;
      webkitSpeechRecognition?: new () => any;
    };
    const SpeechRecognitionCtor = maybeWindow.SpeechRecognition || maybeWindow.webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setVoiceStatus('unsupported');
      setBannerMessage('Voice input unsupported in this browser.');
      emitSidebarEvent('sudarshan:voice-input', { supported: false });
      onVoiceToggle?.(false);
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop?.();
      setIsListening(false);
      setVoiceStatus('idle');
      onVoiceToggle?.(false);
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognitionRef.current = recognition;

    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceStatus('listening');
      setBannerMessage('Listening...');
      onVoiceToggle?.(true);
      emitSidebarEvent('sudarshan:voice-input', { supported: true, state: 'start' });
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        handleAddNote(`Voice note: ${transcript}`);
        emitSidebarEvent('sudarshan:voice-input', { supported: true, state: 'result', transcript });
      }
      setBannerMessage(transcript ? 'Voice note saved.' : 'No speech detected.');
    };

    recognition.onerror = () => {
      setVoiceStatus('unsupported');
      setBannerMessage('Voice input failed.');
      emitSidebarEvent('sudarshan:voice-input', { supported: true, state: 'error' });
    };

    recognition.onend = () => {
      recognitionRef.current = null;
      setIsListening(false);
      setVoiceStatus('idle');
      onVoiceToggle?.(false);
    };

    try {
      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
      setVoiceStatus('unsupported');
      setBannerMessage('Voice input could not start.');
      emitSidebarEvent('sudarshan:voice-input', { supported: true, state: 'start-error' });
      onVoiceToggle?.(false);
    }
  }, [handleAddNote, isListening, onVoiceToggle]);

  useEffect(() => {
    if (!bannerMessage) return;
    const timeout = window.setTimeout(() => setBannerMessage(null), 2400);
    return () => window.clearTimeout(timeout);
  }, [bannerMessage]);

  return (
    <div className={`${themeClassName} h-full w-full`}>
      <SidebarShell isCollapsed={isCollapsed} theme={theme}>
        <SidebarHeader
          isCollapsed={isCollapsed}
          onToggleCollapse={handleToggleCollapse}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="sudarshan-scrollbar min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
            <AnimatePresence mode="wait">
              {!isCollapsed ? (
                <motion.div
                  key="sidebar-content"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <CustomerCard customer={initialSidebarData.customer} />
                  <OutstandingCard outstanding={initialSidebarData.outstanding} />
                  <NotesSection notes={notes} onAddNote={handleAddNote} onDeleteNote={handleDeleteNote} />
                  <TasksSection
                    tasks={tasks}
                    onAddTask={handleAddTask}
                    onToggleTask={handleToggleTask}
                    onDeleteTask={handleDeleteTask}
                  />
                  <AiReplySuggestions
                    suggestions={suggestions}
                    onUseSuggestion={handleUseReply}
                    onCopySuggestion={handleCopyReply}
                  />

                  <div className="space-y-3 rounded-[28px] border border-white/10 bg-white/5 p-4">
                    <VoiceInputButton isListening={isListening} onToggle={handleToggleVoice} />
                    <QuickInvoiceButton onClick={handleQuickInvoice} />
                  </div>

                  {bannerMessage ? (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white"
                    >
                      {bannerMessage}
                    </motion.div>
                  ) : null}

                  <motion.div
                    layout
                    className="rounded-[24px] border border-emerald-500/10 bg-emerald-500/10 p-4 text-sm text-emerald-50"
                  >
                    <p className="font-semibold text-white">Quick Status</p>
                    <p className="mt-2 leading-6 text-emerald-50/90">
                      MVP-ready flow: lead tracking, reminders, AI replies, aur quick billing. ERP aur heavy accounting modules abhi avoid kiye gaye hain.
                    </p>
                    <p className="mt-3 text-xs uppercase tracking-[0.18em] text-emerald-100/70">
                      Active suggestion: {activeSuggestionId ?? 'none'}
                    </p>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="collapsed-rail"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="rounded-[28px] border border-white/10 bg-white/5 p-3 text-center text-xs text-slate-300">
                    <p className="font-semibold text-white">Munshi</p>
                    <p className="mt-1">{voiceStatus === 'unsupported' ? 'No voice' : 'Lead inbox'}</p>
                  </div>
                  <VoiceInputButton isListening={isListening} onToggle={handleToggleVoice} compact />
                  <QuickInvoiceButton onClick={handleQuickInvoice} compact />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </SidebarShell>
    </div>
  );
}
