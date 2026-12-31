import React, { useMemo, useState } from 'react';
import { Smartphone, MapPin, Navigation, CheckCircle2 } from 'lucide-react';
import { SoftwareDemoFrame } from '@/components/demos/shared/SoftwareDemoFrame';
import { DashboardMetric, StatusIndicator } from '@/components/demos/shared/DashboardMetric';
import { formatINR } from '@/components/demos/accounting/accountingEngine';
import {
  DELIVERY_PARTNERS,
  DELIVERY_WORKFLOW_STEPS,
  INITIAL_DELIVERY_ORDERS,
  computeSettlementMetrics,
  getNextDeliveryStatus,
  type DeliveryOrder,
} from '@/components/demos/delivery-management/deliveryEngine';

export const DeliveryExpandedDemo: React.FC = () => {
  const [orders, setOrders] = useState<DeliveryOrder[]>(() =>
    INITIAL_DELIVERY_ORDERS.map((o) => ({ ...o })),
  );
  const [selectedId, setSelectedId] = useState<string>(INITIAL_DELIVERY_ORDERS[0]!.id);
  const [partnerChoice, setPartnerChoice] = useState<string>(DELIVERY_PARTNERS[0]!);

  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedId) ?? orders[0]!,
    [orders, selectedId],
  );

  const settlement = useMemo(() => computeSettlementMetrics(orders), [orders]);

  const handleReset = () => {
    setOrders(INITIAL_DELIVERY_ORDERS.map((o) => ({ ...o })));
    setSelectedId(INITIAL_DELIVERY_ORDERS[0]!.id);
  };

  const assignPartner = (orderId: string, partner: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId || o.status === 'Delivered') return o;
        const nextStatus = o.status === 'New Order' ? 'Partner Assigned' : o.status;
        return { ...o, assignedPartner: partner, status: nextStatus };
      }),
    );
  };

  const advanceOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const next = getNextDeliveryStatus(o.status);
        if (!next) return o;
        const partner = o.assignedPartner ?? partnerChoice;
        return {
          ...o,
          assignedPartner: partner,
          status: next,
          settled: next === 'Delivered' ? true : o.settled,
        };
      }),
    );
  };

  const stepIndex = DELIVERY_WORKFLOW_STEPS.indexOf(selectedOrder.status);
  const routeProgressPct = Math.round(
    (stepIndex / (DELIVERY_WORKFLOW_STEPS.length - 1)) * 100,
  );

  const partnerActionLabel =
    selectedOrder.status === 'New Order'
      ? 'Accept Assignment'
      : selectedOrder.status === 'Partner Assigned'
        ? 'Confirm Pickup'
        : selectedOrder.status === 'Picked Up'
          ? 'Start Delivery'
          : selectedOrder.status === 'Out for Delivery'
            ? 'Complete Delivery'
            : null;

  return (
    <SoftwareDemoFrame
      title="ThinkinIT Delivery — Concept Demo"
      subtitle="Synchronised Dispatch Workspace & Companion Partner Mobile App"
      onReset={handleReset}
    >
      <div className="p-4 sm:p-5 bg-white space-y-5">
        {/* Top KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <DashboardMetric label="Total Orders" value={String(orders.length)} />
          <DashboardMetric
            label="Pending Assignment"
            value={String(orders.filter((o) => o.status === 'New Order').length)}
            tone="warning"
          />
          <DashboardMetric
            label="Active Deliveries"
            value={String(
              orders.filter(
                (o) =>
                  o.status === 'Partner Assigned' ||
                  o.status === 'Picked Up' ||
                  o.status === 'Out for Delivery',
              ).length,
            )}
            tone="violet"
          />
          <DashboardMetric
            label="Delivered"
            value={String(orders.filter((o) => o.status === 'Delivered').length)}
            tone="success"
          />
          <DashboardMetric
            label="Available Partners"
            value={String(DELIVERY_PARTNERS.length)}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Dispatch Table + Simulated Route + Settlement */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-lg border border-border-corporate overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F9F8FD] border-b border-border-corporate text-muted-text">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Order</th>
                    <th className="px-3 py-2 font-semibold">Route</th>
                    <th className="px-3 py-2 font-semibold text-right">Value</th>
                    <th className="px-3 py-2 font-semibold">Partner</th>
                    <th className="px-3 py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-corporate">
                  {orders.map((order) => {
                    const isSelected = order.id === selectedOrder.id;
                    return (
                      <tr
                        key={order.id}
                        onClick={() => setSelectedId(order.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#F4F2FB]/80' : 'hover:bg-[#F9F8FD]'
                        }`}
                      >
                        <td className="px-3 py-2.5">
                          <div className="font-bold text-graphite">{order.id}</div>
                          <div className="text-[10px] text-muted-text">{order.merchant}</div>
                        </td>
                        <td className="px-3 py-2.5 text-[11px] text-secondary-text">
                          {order.pickupLocation} → {order.deliveryLocation}
                        </td>
                        <td className="px-3 py-2.5 text-right font-semibold text-graphite">
                          {formatINR(order.orderValue)}
                        </td>
                        <td className="px-3 py-2.5 text-[11px] text-secondary-text">
                          {order.assignedPartner ?? 'Unassigned'}
                        </td>
                        <td className="px-3 py-2.5">
                          <StatusIndicator
                            label={order.status}
                            tone={
                              order.status === 'Delivered'
                                ? 'success'
                                : order.status === 'New Order'
                                  ? 'warning'
                                  : 'violet'
                            }
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Dispatch Controls for Selected Order */}
            <div className="rounded-lg border border-border-corporate bg-[#F9F8FD] p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-graphite">
                  Selected: {selectedOrder.id}
                </span>
                {selectedOrder.status !== 'Delivered' && (
                  <>
                    <select
                      aria-label="Assign delivery partner"
                      value={selectedOrder.assignedPartner ?? partnerChoice}
                      onChange={(e) => {
                        setPartnerChoice(e.target.value);
                        assignPartner(selectedOrder.id, e.target.value);
                      }}
                      className="rounded border border-border-corporate bg-white px-2.5 py-1.5 text-xs text-graphite"
                    >
                      {DELIVERY_PARTNERS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    {selectedOrder.status === 'New Order' && (
                      <button
                        type="button"
                        onClick={() => assignPartner(selectedOrder.id, partnerChoice)}
                        className="px-3 py-1.5 rounded-md border border-border-corporate bg-white hover:bg-brand-mist text-xs font-semibold text-graphite cursor-pointer"
                      >
                        Assign Partner
                      </button>
                    )}
                  </>
                )}
              </div>

              {partnerActionLabel ? (
                <button
                  type="button"
                  onClick={() => advanceOrder(selectedOrder.id)}
                  className="px-3.5 py-1.5 rounded-md bg-graphite hover:bg-graphite-secondary text-white text-xs font-semibold cursor-pointer"
                >
                  Dispatch: {partnerActionLabel}
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#027A48]">
                  <CheckCircle2 className="w-4 h-4" />
                  Completed (Reset Demo to replay)
                </span>
              )}
            </div>

            {/* Simulated Route Tracking SVG */}
            <div className="rounded-lg border border-border-corporate bg-white p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-graphite inline-flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-brand-violet" aria-hidden="true" />
                  Route Progress ({selectedOrder.id})
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-text">
                  Simulated Tracking (Concept)
                </span>
              </div>

              <svg viewBox="0 0 600 84" className="w-full h-auto" role="img" aria-label="Simulated delivery route progression">
                <line x1="60" y1="34" x2="540" y2="34" stroke="#E4E1F0" strokeWidth="4" strokeLinecap="round" />
                <line
                  x1="60"
                  y1="34"
                  x2={60 + Math.round((480 * routeProgressPct) / 100)}
                  y2="34"
                  stroke="#7C5CFC"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="60" cy="34" r="8" fill="#0C1638" />
                <circle cx="540" cy="34" r="8" fill={routeProgressPct === 100 ? '#027A48' : '#E4E1F0'} stroke="#0C1638" strokeWidth="2" />
                <circle
                  cx={60 + Math.round((480 * routeProgressPct) / 100)}
                  cy="34"
                  r="10"
                  fill="#F5B921"
                  stroke="#0C1638"
                  strokeWidth="2.5"
                />
                <text x="60" y="62" textAnchor="middle" fill="#0C1638" fontSize="11" fontWeight="600" fontFamily="Sora, sans-serif">
                  {selectedOrder.pickupLocation}
                </text>
                <text x="540" y="62" textAnchor="middle" fill="#0C1638" fontSize="11" fontWeight="600" fontFamily="Sora, sans-serif">
                  {selectedOrder.deliveryLocation}
                </text>
              </svg>
            </div>

            {/* Settlement Overview */}
            <div className="rounded-lg border border-border-corporate bg-[#F9F8FD] p-3.5">
              <div className="text-xs font-bold text-graphite mb-2.5">
                Sample Settlement Overview (All Orders)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <DashboardMetric label="Order Amount" value={formatINR(settlement.totalOrderAmount)} />
                <DashboardMetric label="Delivery Charge" value={formatINR(settlement.totalDeliveryCharge)} />
                <DashboardMetric label="Merchant Settlement" value={formatINR(settlement.merchantSettlement)} />
                <DashboardMetric label="Partner Earnings" value={formatINR(settlement.partnerEarnings)} tone="violet" />
                <DashboardMetric label="Outstanding" value={formatINR(settlement.outstandingAmount)} tone="warning" />
              </div>
            </div>
          </div>

          {/* Right: Synchronised Companion Partner Mobile App */}
          <div className="lg:col-span-4 rounded-2xl border-2 border-graphite bg-white p-4 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-border-corporate pb-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-graphite">
                <Smartphone className="w-4 h-4 text-brand-violet" aria-hidden="true" />
                Partner Mobile App
              </span>
              <StatusIndicator label="Synced" tone="violet" />
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-text">Order ID</span>
                <span className="font-bold text-graphite">{selectedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-text">Merchant</span>
                <span className="font-semibold text-graphite">{selectedOrder.merchant}</span>
              </div>
              <div className="rounded-lg bg-[#F9F8FD] border border-border-corporate p-2.5 space-y-1.5">
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-violet shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-muted-text">Pickup</div>
                    <div className="font-medium text-graphite">{selectedOrder.pickupLocation}</div>
                  </div>
                </div>
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#027A48] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-muted-text">Drop Location</div>
                    <div className="font-medium text-graphite">{selectedOrder.deliveryLocation}</div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-text">Assigned Partner</span>
                <span className="font-medium text-graphite">
                  {selectedOrder.assignedPartner ?? 'Pending'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-text">Current Status</span>
                <StatusIndicator
                  label={selectedOrder.status}
                  tone={selectedOrder.status === 'Delivered' ? 'success' : 'violet'}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-border-corporate">
              {partnerActionLabel ? (
                <button
                  type="button"
                  onClick={() => advanceOrder(selectedOrder.id)}
                  className="w-full py-2.5 rounded-lg bg-graphite hover:bg-graphite-secondary text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  {partnerActionLabel}
                </button>
              ) : (
                <div className="w-full py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-center text-xs font-semibold text-[#027A48]">
                  Delivery Completed
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </SoftwareDemoFrame>
  );
};
