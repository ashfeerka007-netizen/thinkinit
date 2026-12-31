import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';

const STAGES = ['Collection', 'Washing', 'Pressing', 'Ready', 'Delivered'] as const;

interface SampleOrder {
  id: string;
  customer: string;
  garments: string;
  amount: string;
  payment: string;
  stageIndex: number;
}

const INITIAL_ORDERS: SampleOrder[] = [
  {
    id: '#LD-204',
    customer: 'Arjun Krishnan',
    garments: '8 Shirts, 4 Trousers • Wash & Fold',
    amount: '₹640',
    payment: 'Paid',
    stageIndex: 0,
  },
  {
    id: '#LD-198',
    customer: 'Priya Nair',
    garments: '5 Formal Suits • Steam Press',
    amount: '₹950',
    payment: 'Paid',
    stageIndex: 2,
  },
  {
    id: '#LD-195',
    customer: 'Rohan Joseph',
    garments: '7 Casuals • Wash & Press',
    amount: '₹490',
    payment: 'Balance Due',
    stageIndex: 3,
  },
];

export const LaundryDemo: React.FC = () => {
  const [orders, setOrders] = useState<SampleOrder[]>(INITIAL_ORDERS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_ORDERS[0]!.id);

  const selected = orders.find((o) => o.id === selectedId) ?? orders[0]!;
  const currentStage = STAGES[selected.stageIndex] ?? 'Collection';

  const advanceOrder = () => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === selected.id && o.stageIndex < STAGES.length - 1
          ? { ...o, stageIndex: o.stageIndex + 1 }
          : o
      )
    );
  };

  const resetDemo = () => {
    setOrders(INITIAL_ORDERS);
    setSelectedId(INITIAL_ORDERS[0]!.id);
  };

  return (
    <div className="rounded-xl border border-border-corporate bg-white p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border-corporate">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-violet">
            Illustrative Workflow (Local Sample State)
          </span>
          <h3 className="text-lg font-semibold text-graphite mt-0.5">
            Interactive Laundry Order Pipeline
          </h3>
        </div>
        <button
          type="button"
          onClick={resetDemo}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-corporate text-xs font-medium text-graphite hover:bg-cloud-white cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Order Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {orders.map((order) => {
          const active = order.id === selected.id;
          return (
            <button
              key={order.id}
              type="button"
              onClick={() => setSelectedId(order.id)}
              className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                active
                  ? 'border-brand-violet bg-soft-lavender/60'
                  : 'border-border-corporate bg-cloud-white hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-brand-violet">{order.id}</span>
                <span className="font-medium text-graphite">{STAGES[order.stageIndex]}</span>
              </div>
              <div className="text-sm font-semibold text-graphite mt-1">{order.customer}</div>
              <div className="text-xs text-muted-text mt-0.5 truncate">{order.garments}</div>
            </button>
          );
        })}
      </div>

      {/* Stage Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {STAGES.map((stage, i) => {
          const done = i < selected.stageIndex;
          const active = i === selected.stageIndex;
          return (
            <div
              key={stage}
              className={`p-2.5 rounded-lg border text-center text-xs font-semibold ${
                active
                  ? 'bg-graphite text-white border-graphite'
                  : done
                    ? 'bg-emerald-50 text-status-success border-emerald-200'
                    : 'bg-cloud-white text-muted-text border-border-corporate'
              }`}
            >
              {stage}
            </div>
          );
        })}
      </div>

      {/* Selected Order Detail + Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-cloud-white border border-border-corporate">
        <div className="text-sm">
          <div className="font-semibold text-graphite">
            {selected.id} · {selected.customer} — <span className="text-brand-violet">{currentStage}</span>
          </div>
          <div className="text-xs text-secondary-text mt-0.5">
            {selected.garments} • {selected.amount} ({selected.payment})
          </div>
        </div>

        <button
          type="button"
          disabled={selected.stageIndex >= STAGES.length - 1}
          onClick={advanceOrder}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-graphite hover:bg-graphite-secondary disabled:opacity-45 text-white text-xs font-medium transition-colors cursor-pointer shrink-0"
        >
          <span>
            {selected.stageIndex >= STAGES.length - 1 ? 'Order Delivered' : 'Advance Stage'}
          </span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
