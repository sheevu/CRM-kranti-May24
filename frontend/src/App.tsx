import { useEffect, useMemo, useState } from 'react';

type HealthResponse = {
  ok: boolean;
  service?: string;
  timestamp?: string;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const cards = [
  { label: 'WhatsApp CRM', value: 'Live sidebar', tone: 'emerald' },
  { label: 'Backend API', value: 'Ready', tone: 'blue' },
  { label: 'Extensions', value: 'MV3 build', tone: 'amber' },
];

export default function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`${apiBaseUrl}/health`)
      .then((response) => response.json())
      .then((data: HealthResponse) => {
        if (!cancelled) setHealth(data);
      })
      .catch(() => {
        if (!cancelled) setHealth({ ok: false });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const lastStatus = useMemo(() => {
    if (loading) return 'Checking backend...';
    if (health?.ok) return `Connected to ${health.service ?? 'backend'}`;
    return 'Backend unreachable';
  }, [health, loading]);

  return (
    <main className="min-h-full px-6 py-8 text-white sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section className="overflow-hidden rounded-[32px] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-emerald-950/20 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
                India-first WhatsApp CRM
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                Sudarshan AI Munshi
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                WhatsApp CRM, follow-ups, quick invoices, and AI reply workflows for MSMEs.
              </p>
            </div>
            <div className="rounded-[24px] border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
              <p className="font-semibold">Backend status</p>
              <p className="mt-1">{lastStatus}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.label}
              className="rounded-[28px] border border-white/10 bg-slate-950/60 p-5 shadow-xl shadow-slate-950/20 backdrop-blur"
            >
              <p className="text-sm text-slate-400">{card.label}</p>
              <p className="mt-3 text-2xl font-semibold text-white">{card.value}</p>
              <div
                className={`mt-5 h-1.5 rounded-full ${
                  card.tone === 'emerald'
                    ? 'bg-emerald-400'
                    : card.tone === 'blue'
                      ? 'bg-sky-400'
                      : 'bg-amber-400'
                }`}
              />
            </article>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <article className="rounded-[28px] border border-white/10 bg-white/8 p-6 text-slate-100 shadow-xl shadow-slate-950/20">
            <h2 className="text-lg font-semibold">Project scope</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <li>• WhatsApp sidebar injected into WhatsApp Web</li>
              <li>• Notes, tasks, customer card, AI replies, and quick invoice actions</li>
              <li>• Backend API for reply suggestions, invoice drafts, and activity events</li>
              <li>• Extension, backend, and frontend workspaces are now present in the repo</li>
            </ul>
          </article>

          <article className="rounded-[28px] border border-white/10 bg-white/8 p-6 text-slate-100 shadow-xl shadow-slate-950/20">
            <h2 className="text-lg font-semibold">Local URLs</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p>
                Frontend: <span className="text-white">{window.location.origin}</span>
              </p>
              <p>
                Backend: <span className="text-white">{apiBaseUrl}</span>
              </p>
              <p>
                Health: <span className="text-white">{health?.ok ? 'OK' : 'Pending'}</span>
              </p>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}

