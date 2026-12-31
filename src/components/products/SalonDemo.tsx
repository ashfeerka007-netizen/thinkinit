import React, { useState } from 'react';
import { Plus, ArrowRight, Check, RotateCcw } from 'lucide-react';

interface QueueItem {
  token: string;
  customer: string;
  service: string;
}

const INITIAL_SERVING: QueueItem = {
  token: 'A-12',
  customer: 'Arjun S.',
  service: 'Haircut & Styling',
};

const INITIAL_QUEUE: QueueItem[] = [
  { token: 'A-13', customer: 'Vikram N.', service: 'Beard Grooming' },
  { token: 'A-14', customer: 'Nikhil Raj', service: 'Haircut & Wash' },
  { token: 'A-15', customer: 'Sanjay K.', service: 'Facial & Cleanup' },
];

export const SalonDemo: React.FC = () => {
  const [serving, setServing] = useState<QueueItem | null>(INITIAL_SERVING);
  const [queue, setQueue] = useState<QueueItem[]>(INITIAL_QUEUE);
  const [nextNum, setNextNum] = useState(16);

  const nextToken = queue[0] ?? null;

  const addSampleToken = () => {
    const token = `A-${nextNum}`;
    setQueue((prev) => [
      ...prev,
      { token, customer: 'Walk-in Guest', service: 'Haircut & Grooming' },
    ]);
    setNextNum((n) => n + 1);
  };

  const callNext = () => {
    if (queue.length === 0) return;
    const [first, ...rest] = queue;
    if (first) setServing(first);
    setQueue(rest);
  };

  const completeService = () => {
    setServing(null);
  };

  const resetDemo = () => {
    setServing(INITIAL_SERVING);
    setQueue(INITIAL_QUEUE);
    setNextNum(16);
  };

  return (
    <div className="rounded-xl border border-border-corporate bg-white p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border-corporate">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-violet">
            Simulated Queue (Demonstration Data Only)
          </span>
          <h3 className="text-lg font-semibold text-graphite mt-0.5">
            Live Salon &amp; Barber Queue Simulator
          </h3>
        </div>
        <button
          type="button"
          onClick={resetDemo}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-corporate text-xs font-medium text-graphite hover:bg-cloud-white cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Demo</span>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={addSampleToken}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border-corporate bg-cloud-white hover:bg-white text-xs font-medium text-graphite cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Add Sample Token</span>
        </button>
        <button
          type="button"
          onClick={callNext}
          disabled={queue.length === 0}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-graphite hover:bg-graphite-secondary disabled:opacity-45 text-white text-xs font-medium cursor-pointer"
        >
          <span>Call Next Customer</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={completeService}
          disabled={!serving}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border-corporate bg-white hover:bg-cloud-white disabled:opacity-45 text-xs font-medium text-graphite cursor-pointer"
        >
          <Check className="w-3.5 h-3.5 text-status-success" aria-hidden="true" />
          <span>Complete Service</span>
        </button>
      </div>

      {/* Desk + Mobile Customer Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-lg bg-graphite text-white">
              <div className="text-[10px] uppercase tracking-wider text-slate-300">Now Serving</div>
              <div className="text-3xl font-bold mt-1">{serving ? serving.token : '—'}</div>
              <div className="text-xs text-slate-300 mt-1">
                {serving ? `${serving.customer} · ${serving.service}` : 'Chair ready for next'}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-cloud-white border border-border-corporate">
              <div className="text-[10px] uppercase tracking-wider text-brand-violet font-semibold">
                Next Token
              </div>
              <div className="text-3xl font-bold text-graphite mt-1">
                {nextToken ? nextToken.token : '—'}
              </div>
              <div className="text-xs text-muted-text mt-1">
                {nextToken ? `Est. wait ~${serving ? 8 : 0} mins` : 'Queue empty'}
              </div>
            </div>
          </div>

          <div className="divide-y divide-border-corporate border border-border-corporate rounded-lg px-4 text-sm">
            {queue.length === 0 ? (
              <div className="py-4 text-center text-xs text-muted-text">
                No waiting tokens. Click &quot;Add Sample Token&quot; to simulate a walk-in.
              </div>
            ) : (
              queue.map((item, idx) => (
                <div key={item.token} className="py-2.5 flex items-center justify-between">
                  <div>
                    <strong className="text-graphite mr-2">{item.token}</strong>
                    <span className="text-secondary-text">{item.customer}</span>
                    <span className="text-xs text-muted-text ml-2">· {item.service}</span>
                  </div>
                  <span className="text-xs font-medium text-brand-violet">
                    ~{(idx + 1) * 8} mins
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Simulated Mobile Customer View */}
        <div className="lg:col-span-5 rounded-xl border border-border-corporate bg-cloud-white p-4 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-text mb-2">
              Customer Mobile Preview
            </div>
            <div className="p-4 rounded-lg bg-white border border-border-corporate text-center">
              <div className="text-[10px] text-muted-text uppercase">Next Waiting Token</div>
              <div className="text-3xl font-bold text-graphite mt-1">
                {nextToken ? nextToken.token : 'None'}
              </div>
              <div className="text-xs text-brand-violet font-medium mt-1">
                {nextToken
                  ? `Position #1 in queue · Est. wait ~${serving ? 8 : 0} mins`
                  : 'All customers served'}
              </div>
            </div>
          </div>
          <p className="text-[11px] text-muted-text mt-3">
            Simulated values only — not connected to live salon records.
          </p>
        </div>
      </div>
    </div>
  );
};
