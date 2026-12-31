import React from 'react';
import { ArrowUpRight, Truck, Smartphone } from 'lucide-react';
import {
  INITIAL_DELIVERY_ORDERS,
  DELIVERY_WORKFLOW_STEPS,
} from '@/components/demos/delivery-management/deliveryEngine';
import { formatINR } from '@/components/demos/accounting/accountingEngine';
import { StatusIndicator } from '@/components/demos/shared/DashboardMetric';

export const DeliveryMiniPreview: React.FC = () => {
  const activeOrder = INITIAL_DELIVERY_ORDERS[2]!; // Out for Delivery
  const stepIndex = DELIVERY_WORKFLOW_STEPS.indexOf(activeOrder.status);

  return (
    <div className="rounded-xl border border-border-corporate bg-white shadow-[0_10px_30px_-14px_rgba(12,22,56,0.12)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-[#F9F8FD] border-b border-border-corporate">
        <div className="flex items-center gap-2">
          <Truck className="w-3.5 h-3.5 text-brand-violet" aria-hidden="true" />
          <span className="text-xs font-semibold text-graphite">ThinkinIT Delivery</span>
        </div>

        <a
          href="/demos/delivery-management/"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-[11px] font-medium transition-colors"
        >
          <span>Try Delivery Demo</span>
          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>

      <div className="p-3.5 sm:p-4 bg-[#F9F8FD]/50 grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        {/* Mini Dispatch Table */}
        <div className="md:col-span-8 rounded-lg border border-border-corporate bg-white overflow-hidden flex flex-col justify-between">
          <div className="px-3 py-2 bg-[#F9F8FD] border-b border-border-corporate text-[11px] font-semibold text-graphite flex justify-between">
            <span>Dispatch Board (Sample)</span>
            <span className="text-muted-text font-normal">4 Active Orders</span>
          </div>
          <div className="divide-y divide-border-corporate">
            {INITIAL_DELIVERY_ORDERS.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-graphite truncate">
                    {order.id} · {order.merchant}
                  </div>
                  <div className="text-[10px] text-muted-text truncate">
                    {order.assignedPartner ?? 'Awaiting partner assignment'}
                  </div>
                </div>
                <StatusIndicator
                  label={order.status}
                  tone={
                    order.status === 'Delivered'
                      ? 'success'
                      : order.status === 'Out for Delivery'
                        ? 'violet'
                        : 'neutral'
                  }
                />
              </div>
            ))}
          </div>
          {/* Progress Indicator */}
          <div className="px-3 py-2.5 bg-[#F9F8FD] border-t border-border-corporate">
            <div className="flex items-center justify-between text-[10px] text-muted-text mb-1.5">
              <span>Order {activeOrder.id} Progress</span>
              <span className="font-semibold text-graphite">
                Step {stepIndex + 1} of {DELIVERY_WORKFLOW_STEPS.length}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1">
              {DELIVERY_WORKFLOW_STEPS.map((s, idx) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full ${
                    idx <= stepIndex ? 'bg-brand-violet' : 'bg-[#E4E1F0]'
                  }`}
                  title={s}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Companion Mobile App Preview */}
        <div className="md:col-span-4 rounded-lg border-2 border-graphite bg-white p-3 flex flex-col justify-between space-y-2.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1 font-semibold text-graphite">
              <Smartphone className="w-3 h-3 text-brand-violet" aria-hidden="true" />
              Partner App
            </span>
            <span className="text-muted-text">{activeOrder.id}</span>
          </div>
          <div className="space-y-1 text-[10px]">
            <div className="font-semibold text-graphite">{activeOrder.merchant}</div>
            <div className="text-muted-text">
              Drop: {activeOrder.deliveryLocation}
            </div>
            <div className="font-semibold text-graphite pt-0.5">
              COD / Value: {formatINR(activeOrder.orderValue)}
            </div>
          </div>
          <div className="px-2 py-1.5 rounded bg-brand-mist text-center text-[10px] font-semibold text-graphite">
            {activeOrder.status}
          </div>
        </div>
      </div>
    </div>
  );
};
