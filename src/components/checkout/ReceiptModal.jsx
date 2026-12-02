"use client";

import { useRef } from "react";
import { siteConfig } from "@/constants/site";
import { formatUsd } from "@/lib/formatUsd";

export const ReceiptModal = ({ order, onClose }) => {
  const receiptRef = useRef(null);

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-(--theme-overlay)/75 p-3 backdrop-blur-sm animate-in fade-in sm:p-5"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative my-auto flex max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-(--theme-border) bg-(--theme-surface) text-ink shadow-2xl dark:border-(--theme-border) dark:bg-(--theme-surface) dark:text-ink sm:max-h-[calc(100dvh-2.5rem)] print:my-0 print:max-h-none print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:shadow-none">
        {/* Top Control Bar (Hidden when printing) */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-(--theme-border) bg-(--theme-surface) px-4 py-3 dark:border-(--theme-border) dark:bg-(--theme-surface) sm:px-6 sm:py-4 print:hidden">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand/10 text-brand font-bold">
              <i className="ri-bill-line" />
            </span>
            <span className="text-xs font-bold text-ink dark:text-ink">
              Official Digital Invoice &bull; #{order.id}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 rounded-xl bg-ink/10 hover:bg-ink/15 dark:bg-ink/10 dark:hover:bg-ink/15 px-3 py-1.5 text-xs font-bold transition text-ink dark:text-ink"
              title="Print or Save PDF"
            >
              <i className="ri-printer-line" /> Print / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close invoice"
              className="grid h-8 w-8 place-items-center rounded-full hover:bg-ink/10 dark:hover:bg-ink/10 transition"
            >
              <i className="ri-close-line text-lg" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Container */}
        <div
          ref={receiptRef}
          className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 sm:p-7 print:m-0 print:overflow-visible print:p-0"
        >
          {/* Invoice Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-(--theme-border) pb-6 dark:border-(--theme-border)">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-(--theme-button-text) font-black text-sm">
                  <i className="ri-restaurant-2-fill" />
                </span>
                <span className="font-display text-2xl font-black text-ink dark:text-ink">
                  {siteConfig.name}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-700 dark:text-ink/60">
                Fresh &amp; Delicious Gourmet Dining
              </p>
              <p className="text-[11px] text-ink-700/80 dark:text-ink/50">
                {siteConfig.contact.address}
              </p>
              <p className="text-[11px] text-ink-700/80 dark:text-ink/50">
                Tel: {siteConfig.contact.phone} | {siteConfig.contact.email}
              </p>
            </div>

            <div className="sm:text-right">
              <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-extrabold text-brand">
                {order.paymentStatus || "Order Confirmed"}
              </span>
              <h2 className="mt-2 text-lg font-black text-ink dark:text-ink font-mono">
                {order.id}
              </h2>
              <p className="text-xs text-ink-700 dark:text-ink/60">
                Date: {order.date || "Today"}
              </p>
              <p className="text-xs text-ink-700 dark:text-ink/60">
                Type:{" "}
                <strong>{order.orderType || order.type || "Delivery"}</strong>
              </p>
            </div>
          </div>

          {/* Customer & Delivery Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-(--theme-surface) p-4 text-xs dark:bg-(--theme-surface) dark:text-ink">
            <div>
              <span className="font-extrabold uppercase tracking-wider text-brand dark:text-brand-300 text-[10px]">
                Billed To:
              </span>
              <p className="mt-1 font-bold text-ink dark:text-ink text-sm">
                {order.customer}
              </p>
              <p className="text-ink-700 dark:text-ink/70">{order.phone}</p>
              {order.email && (
                <p className="text-ink-700 dark:text-ink/70">{order.email}</p>
              )}
            </div>

            <div>
              <span className="font-extrabold uppercase tracking-wider text-brand dark:text-brand-300 text-[10px]">
                Delivery Details:
              </span>
              <p className="mt-1 font-medium text-ink dark:text-ink">
                {order.address || "Dine-in / Pickup at Counter"}
              </p>
              <p className="mt-0.5 text-ink-700 dark:text-ink/70">
                Payment:{" "}
                <strong>{order.paymentMethod || "Cash on Delivery"}</strong>
              </p>
              {order.notes && (
                <p className="mt-1 italic text-amber-700 dark:text-amber-300">
                  Note: &ldquo;{order.notes}&rdquo;
                </p>
              )}
            </div>
          </div>

          {/* Itemized Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-(--theme-border) pb-2 text-ink-700 dark:border-(--theme-border) dark:text-ink/60">
                  <th className="py-2.5 font-bold">Dish Item</th>
                  <th className="py-2.5 text-center font-bold">Qty</th>
                  <th className="py-2.5 text-right font-bold">Price</th>
                  <th className="py-2.5 text-right font-bold">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--theme-border) dark:divide-(--theme-border)">
                {(order.items || []).map((item, idx) => {
                  const qty = item.qty || item.quantity || 1;
                  const priceStr = item.price || item.menuItemPrice || "$0.00";
                  const unitPrice =
                    Number(String(priceStr).replace("$", "")) || 0;
                  const lineTotal = (unitPrice * qty).toFixed(2);

                  return (
                    <tr key={idx} className="py-2">
                      <td className="py-2.5 font-semibold text-ink dark:text-ink">
                        {item.name || item.menuItemName}
                      </td>
                      <td className="py-2.5 text-center text-ink-700 dark:text-ink/70">
                        {qty}
                      </td>
                      <td className="py-2.5 text-right text-ink-700 dark:text-ink/70">
                        {formatUsd(unitPrice)}
                      </td>
                      <td className="py-2.5 text-right font-bold text-ink dark:text-ink">
                        {formatUsd(lineTotal)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Financial Breakdown */}
          <div className="border-t border-(--theme-border) pt-4 dark:border-(--theme-border)">
            <div className="ml-auto max-w-xs space-y-1.5 text-xs">
              <div className="flex justify-between text-ink-700 dark:text-ink/70">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-ink dark:text-ink">
                  {formatUsd(order.subtotal)}
                </span>
              </div>

              {order.discount && order.discount !== "$0.00" && (
                <div className="flex justify-between font-semibold text-brand">
                  <span>
                    Discount {order.coupon ? `(${order.coupon})` : ""}:
                  </span>
                  <span>{formatUsd(order.discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-ink-700 dark:text-ink/70">
                <span>Delivery Charge:</span>
                <span className="font-semibold text-ink dark:text-ink">
                  {order.deliveryFee === "FREE" ||
                  order.deliveryFee === 0 ||
                  order.deliveryFee === "$0.00"
                    ? "FREE"
                    : formatUsd(order.deliveryFee)}
                </span>
              </div>

              {order.tax && (
                <div className="flex justify-between text-ink-700 dark:text-ink/70">
                  <span>Estimated Tax (5%):</span>
                  <span className="font-semibold text-ink dark:text-ink">
                    {formatUsd(order.tax)}
                  </span>
                </div>
              )}

              <div className="flex justify-between border-t border-(--theme-border) pt-2 text-base font-extrabold text-ink dark:border-(--theme-border) dark:text-ink">
                <span>Grand Total:</span>
                <span className="font-display text-lg text-brand dark:text-brand-300">
                  {formatUsd(order.total)}
                </span>
              </div>
            </div>
          </div>

          {/* Receipt Footer */}
          <div className="border-t border-dashed border-(--theme-border) pt-4 text-center text-[11px] text-ink-700 dark:border-(--theme-border) dark:text-ink/50">
            <p className="font-bold">
              Thank you for dining with {siteConfig.name}!
            </p>
            <p className="mt-0.5">
              Questions about this order? Call our kitchen hotline at{" "}
              {siteConfig.contact.phone}.
            </p>
          </div>
        </div>

        {/* Modal Bottom Actions (Hidden when printing) */}
        <div className="flex shrink-0 flex-col items-center justify-between gap-3 border-t border-(--theme-border) bg-(--theme-surface) px-4 py-3 dark:border-(--theme-border) dark:bg-(--theme-surface) sm:flex-row sm:px-6 sm:py-4 print:hidden">
          <p className="text-xs text-ink-700 dark:text-ink/60">
            Receipt saved in your order history.
          </p>
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={handlePrint}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-90 dark:bg-brand dark:text-(--theme-button-text) sm:flex-none"
            >
              <i className="ri-printer-line" /> Print Receipt
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex flex-1 items-center justify-center rounded-xl border border-(--theme-border) bg-(--theme-surface) px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-ink/5 dark:border-(--theme-border) dark:bg-(--theme-surface) dark:text-ink sm:flex-none"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
