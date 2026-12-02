"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useAuth } from "@/context/AuthContext";
import { useStore } from "@/context/StoreContext";
import { ReceiptModal } from "@/components/checkout/ReceiptModal";
import { formatUsd } from "@/lib/formatUsd";

export const UserDashboard = () => {
  const { user: authUser, isAuthenticated, mounted, updateProfile } = useAuth();
  const {
    orders,
    reservations,
    updateReservationStatus,
    reviews,
    addReview,
  } = useStore();
  const [activeTab, setActiveTab] = useState("orders"); // orders, bookings, reviews, profile
  const [profileDraft, setProfileDraft] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [selectedOrderReceipt, setSelectedOrderReceipt] = useState(null);
  const user = profileDraft || authUser;

  // Review modal state (Task 5.4)
  const [reviewModalData, setReviewModalData] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const userOrders = authUser
    ? orders.filter(
        (order) =>
          order.userId === authUser.id ||
          order.email?.toLowerCase() === authUser.email.toLowerCase()
      )
    : [];

  const userReservations = authUser
    ? reservations.filter(
        (r) =>
          !r.email ||
          r.email.toLowerCase() === authUser.email.toLowerCase() ||
          r.guestName === authUser.name
      )
    : reservations;

  const userReviews = authUser
    ? reviews.filter(
        (review) =>
          review.userId === authUser.id ||
          review.email?.toLowerCase() === authUser.email.toLowerCase()
      )
    : [];

  const handleProfileSave = (e) => {
    e.preventDefault();
    setProfileError("");
    const result = updateProfile({
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      address: user.address || "",
    });
    if (result.success) {
      setProfileDraft(result.user);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } else {
      setProfileError(result.error);
    }
  };

  if (!mounted) {
    return (
      <div className="grid min-h-screen place-items-center pt-24 text-sm text-ink-700 dark:bg-(--theme-page) dark:text-ink/60">
        Loading your account...
      </div>
    );
  }

  if (mounted && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-(--theme-page) pb-20 pt-32 transition-colors duration-300 dark:bg-(--theme-page) dark:text-ink flex items-center justify-center">
        <Container className="max-w-md text-center">
          <div className="rounded-4xl border border-(--theme-border) bg-(--theme-surface) p-8 shadow-2xl dark:border-(--theme-border) dark:bg-(--theme-surface)">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-brand/10 text-3xl text-brand">
              <i className="ri-user-smile-line" />
            </span>
            <h1 className="mt-4 font-display text-2xl font-bold text-ink dark:text-ink">
              Customer Sign In
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-ink-700/70 dark:text-ink/60">
              Please sign in or register to view your order history and manage table reservations.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link href="/login" className="btn-brand py-3! text-xs!">
                Sign In / Register <i className="ri-arrow-right-line" />
              </Link>
              <Link
                href="/"
                className="mt-2 text-xs font-semibold text-ink-700/60 hover:text-brand dark:text-ink/50"
              >
                &larr; Return to Homepage
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-(--theme-page) pb-20 pt-28 transition-colors duration-300 dark:bg-(--theme-page) dark:text-ink">
      {selectedOrderReceipt && (
        <ReceiptModal
          order={selectedOrderReceipt}
          onClose={() => setSelectedOrderReceipt(null)}
        />
      )}

      {/* Client-Side Review & Rating Modal (Task 5.4) */}
      {reviewModalData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-(--theme-overlay)/70 backdrop-blur-xs animate-in fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md rounded-3xl bg-(--theme-surface) p-6 shadow-2xl dark:bg-(--theme-surface) dark:text-ink border border-(--theme-border) dark:border-(--theme-border)">
            <button
              type="button"
              onClick={() => setReviewModalData(null)}
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full hover:bg-ink/10 dark:hover:bg-ink/10"
            >
              <i className="ri-close-line text-lg" />
            </button>

            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-2xl text-brand">
              <i className="ri-star-smile-fill" />
            </span>

            <h3 className="mt-3 font-display text-xl font-bold text-ink dark:text-ink">
              Rate &amp; Review Dish
            </h3>
            <p className="mt-1 text-xs text-ink-700 dark:text-ink/60">
              Share your feedback on <strong>{reviewModalData.dishName}</strong>
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!reviewComment.trim()) return;
                addReview({
                  dishId: reviewModalData.dishId || 1,
                  dishName: reviewModalData.dishName,
                  userId: authUser.id,
                  email: user.email,
                  customerName: user.name || "Foodie Patron",
                  rating: reviewRating,
                  comment: reviewComment.trim(),
                });
                setReviewSuccess(true);
                setTimeout(() => {
                  setReviewSuccess(false);
                  setReviewModalData(null);
                  setReviewComment("");
                }, 1800);
              }}
              className="mt-4 space-y-4"
            >
              <div>
                <label className="text-xs font-bold text-ink dark:text-ink block mb-1">
                  Overall Rating:
                </label>
                <div className="flex items-center gap-2 text-2xl text-amber-500 cursor-pointer">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <i
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className={star <= reviewRating ? "ri-star-fill" : "ri-star-line"}
                    />
                  ))}
                  <span className="text-xs font-bold text-ink-700 dark:text-ink/70 ml-2">
                    {reviewRating} of 5 Stars
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-ink dark:text-ink block mb-1">
                  Your Review / Food Experience:
                </label>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="How was the flavor, texture, warmth, and culinary presentation?..."
                  className="w-full rounded-2xl border border-(--theme-border) bg-(--theme-surface) p-3 text-xs text-ink outline-none focus:border-brand dark:border-(--theme-border) dark:bg-(--theme-surface) dark:text-ink resize-none"
                />
              </div>

              {reviewSuccess ? (
                <div className="rounded-xl border border-(--theme-border) bg-(--theme-surface) p-3 text-center text-xs font-bold text-brand">
                  🎉 Thank you! Your review was successfully published.
                </div>
              ) : (
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReviewModalData(null)}
                    className="rounded-xl border border-(--theme-border) px-4 py-2 text-xs font-bold text-ink hover:bg-ink/5 dark:border-(--theme-border) dark:text-ink"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-brand py-2! px-5! text-xs!"
                  >
                    Submit Review
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      <Container>
        {/* User Profile Header Card */}
        <div className="relative mb-8 overflow-hidden rounded-4xl border border-(--theme-border) bg-linear-to-br from-[#171512] via-[#24211d] to-[#171512] p-6 text-white shadow-xl dark:border-(--theme-border) md:p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/30 blur-3xl" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <div className="relative">
                <span
                  className="grid h-20 w-20 place-items-center rounded-2xl border-2 border-brand-300 bg-brand/15 font-display text-3xl font-bold text-brand-300 shadow-lg"
                  aria-label={`${user.name} profile`}
                >
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-xs text-white">
                  <i className="ri-check-line" />
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-extrabold md:text-3xl">
                    {user.name}
                  </h1>
                </div>
                <p className="mt-1 text-sm text-white/70">
                  {user.email}
                  {user.phone ? ` · ${user.phone}` : ""}
                </p>
                <p className="mt-0.5 text-xs text-white/50">
                  Member since{" "}
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>

            <Link href="/order" className="btn-brand py-2.5! px-4! text-xs!">
              Order Food <i className="ri-arrow-right-line" />
            </Link>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="mb-6 flex flex-wrap gap-2 border-b border-(--theme-border) pb-4 dark:border-(--theme-border)">
          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
              activeTab === "orders"
                ? "bg-brand text-(--theme-button-text) shadow-sm"
                : "bg-(--theme-surface)/60 text-ink-700 hover:bg-(--theme-surface) dark:bg-(--theme-surface) dark:text-ink/70 dark:hover:bg-ink/10"
            }`}
          >
            <i className="ri-shopping-bag-3-line" /> My Orders ({userOrders.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("bookings")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
              activeTab === "bookings"
                ? "bg-brand text-(--theme-button-text) shadow-sm"
                : "bg-(--theme-surface)/60 text-ink-700 hover:bg-(--theme-surface) dark:bg-(--theme-surface) dark:text-ink/70 dark:hover:bg-ink/10"
            }`}
          >
            <i className="ri-calendar-check-line" /> My Reservations ({userReservations.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("reviews")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
              activeTab === "reviews"
                ? "bg-brand text-(--theme-button-text) shadow-sm"
                : "bg-(--theme-surface)/60 text-ink-700 hover:bg-(--theme-surface) dark:bg-(--theme-surface) dark:text-ink/70 dark:hover:bg-ink/10"
            }`}
          >
            <i className="ri-star-smile-line" /> My Reviews &amp; Ratings ({userReviews.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
              activeTab === "profile"
                ? "bg-brand text-(--theme-button-text) shadow-sm"
                : "bg-(--theme-surface)/60 text-ink-700 hover:bg-(--theme-surface) dark:bg-(--theme-surface) dark:text-ink/70 dark:hover:bg-ink/10"
            }`}
          >
            <i className="ri-user-settings-line" /> Account Settings
          </button>
        </div>

        {/* TAB 1: MY ORDERS */}
        {activeTab === "orders" ? (
          <div className="space-y-4">
            {userOrders.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-(--theme-border) p-12 text-center dark:border-(--theme-border)">
                <i className="ri-shopping-bag-3-line text-4xl text-ink-700/40 dark:text-ink/40" />
                <h3 className="mt-3 font-display text-lg font-bold text-ink dark:text-ink">No orders yet</h3>
                <p className="mt-1 text-xs text-ink-700/60 dark:text-ink/60">Explore our delicious menu and place your first order.</p>
                <Link href="/order" className="btn-brand mt-4 inline-flex py-2! text-xs!">
                  Order Now <i className="ri-arrow-right-line" />
                </Link>
              </div>
            ) : (
              userOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-3xl border border-(--theme-border) bg-(--theme-surface) p-6 shadow-sm transition-all hover:border-brand/40 dark:border-(--theme-border) dark:bg-(--theme-surface)"
                >
                  <div className="flex flex-col justify-between gap-3 border-b border-(--theme-border) pb-4 dark:border-(--theme-border) sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-extrabold text-brand dark:text-brand-300">
                          {order.id}
                        </span>
                        <span className="text-xs text-ink-700/60 dark:text-ink/50">
                          &middot; {order.date}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-700/60 dark:text-ink/60">
                        <i className="ri-map-pin-line mr-1" />
                        {order.address}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand dark:text-brand-300">
                        <i className="ri-checkbox-circle-fill mr-1" />
                        {order.status}
                      </span>
                      <span className="font-display text-lg font-extrabold text-ink dark:text-ink">
                        {formatUsd(order.total)}
                      </span>
                    </div>
                  </div>

                  {/* Items preview */}
                  <div className="mt-4">
                    <p className="text-xs text-ink-700/70 dark:text-ink/70">
                      <strong>Items:</strong> {order.itemsSummary || (order.items && order.items.map((i) => `${i.name} (x${i.qty})`).join(", "))}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap justify-end gap-3 pt-2">
                    <Link
                      href={`/order-tracking?orderId=${order.id}`}
                      className="btn-brand text-xs py-2! px-3.5! flex items-center gap-1.5 shadow-xs"
                    >
                      <i className="ri-e-bike-2-fill" /> Track Live
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setReviewModalData({
                          dishId: order.items?.[0]?.id || 1,
                          dishName:
                            order.items?.[0]?.name ||
                            order.itemsSummary?.split(",")[0] ||
                            "Featured Dish",
                        })
                      }
                      className="btn-outline text-xs py-2! px-3.5! flex items-center gap-1.5 dark:bg-(--theme-surface) dark:text-amber-400 dark:border-(--theme-border) text-amber-700"
                    >
                      <i className="ri-star-smile-line" /> Rate &amp; Review Dish
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedOrderReceipt(order)}
                      className="btn-outline text-xs py-2! px-3.5! flex items-center gap-1.5 dark:bg-(--theme-surface) dark:text-ink dark:border-(--theme-border)"
                    >
                      <i className="ri-printer-line" /> View &amp; Print Receipt
                    </button>
                    <Link
                      href="/order"
                      className="btn-outline text-xs py-2! px-4! dark:bg-(--theme-surface) dark:text-ink dark:border-(--theme-border)"
                    >
                      <i className="ri-repeat-line mr-1" /> Reorder Dishes
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : null}

        {/* TAB 2: MY RESERVATIONS */}
        {activeTab === "bookings" ? (
          <div className="space-y-4">
            {userReservations.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-(--theme-border) p-12 text-center dark:border-(--theme-border)">
                <i className="ri-calendar-check-line text-4xl text-ink-700/40 dark:text-ink/40" />
                <h3 className="mt-3 font-display text-lg font-bold text-ink dark:text-ink">No table bookings yet</h3>
                <p className="mt-1 text-xs text-ink-700/60 dark:text-ink/60">Reserve a table in advance for an unforgettable dining experience.</p>
                <Link href="/reservation" className="btn-brand mt-4 inline-flex py-2! text-xs!">
                  Book a Table <i className="ri-arrow-right-line" />
                </Link>
              </div>
            ) : (
              userReservations.map((res) => (
                <div
                  key={res.id}
                  className="flex flex-col justify-between gap-4 rounded-3xl border border-(--theme-border) bg-(--theme-surface) p-6 shadow-sm dark:border-(--theme-border) dark:bg-(--theme-surface) hover:border-brand/40 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-brand dark:text-brand-300">
                        {res.id}
                      </span>

                      {/* Status Tag Polish (Task 4.3) */}
                      {res.status === "Confirmed" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand ring-1 ring-brand/20 dark:text-brand-300">
                          <i className="ri-checkbox-circle-fill text-sm" /> Confirmed &bull; Reserved
                        </span>
                      ) : res.status === "Cancelled" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-3 py-1 text-xs font-bold text-rose-700 ring-1 ring-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400">
                          <i className="ri-close-circle-fill text-sm" /> Cancelled
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-500/20 dark:bg-amber-500/20 dark:text-amber-300">
                          <i className="ri-time-fill text-sm animate-pulse" /> Pending Host Review
                        </span>
                      )}

                      {/* Seating Layout Tag (Task 4.1) */}
                      <span className="rounded-lg bg-ink/5 px-2.5 py-1 text-[11px] font-semibold text-ink-700 dark:bg-ink/10 dark:text-ink/80">
                        <i className="ri-map-pin-2-line mr-1 text-brand" /> {res.seatingZone || "Main Hall"}
                      </span>

                      {/* Occasion Tag (Task 4.2) */}
                      <span className="rounded-lg bg-brand/5 px-2.5 py-1 text-[11px] font-semibold text-brand dark:bg-brand/20 dark:text-brand-300">
                        <i className="ri-sparkling-fill mr-1" /> {res.occasion || "Dining"}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold text-ink dark:text-ink">
                        Table for {res.guests} &middot; {res.guestName}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink-700/70 dark:text-ink/60">
                        <span>
                          <i className="ri-calendar-line mr-1 text-brand" /> {res.date} at {res.time}
                        </span>
                        <span>&bull;</span>
                        <span className="font-bold text-brand dark:text-brand-300">
                          <i className="ri-restaurant-line mr-1" /> {res.table}
                        </span>
                        {res.phone && (
                          <>
                            <span>&bull;</span>
                            <span><i className="ri-phone-line mr-1" /> {res.phone}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Add-ons & Decoration Notes Display */}
                    {(res.addOns?.length > 0 || res.decorationNotes) && (
                      <div className="rounded-2xl bg-(--theme-surface) p-3 text-xs dark:bg-(--theme-surface) space-y-1">
                        {res.addOns?.length > 0 && (
                          <p className="text-ink-700 dark:text-ink/70">
                            <strong>Add-ons:</strong> {res.addOns.join(" &bull; ")}
                          </p>
                        )}
                        {res.decorationNotes && (
                          <p className="italic text-amber-700 dark:text-amber-300">
                            <strong>Note:</strong> &ldquo;{res.decorationNotes}&rdquo;
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 sm:pt-0 sm:self-center">
                    {res.status !== "Cancelled" && (
                      <button
                        type="button"
                        onClick={() => updateReservationStatus(res.id, "Cancelled")}
                        className="rounded-xl border border-rose-500/20 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition"
                      >
                        Cancel Booking
                      </button>
                    )}
                    <Link href="/reservation" className="btn-brand text-xs py-2! px-3.5!">
                      <i className="ri-add-line mr-1" /> New Booking
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : null}

        {/* TAB 3: MY REVIEWS & RATINGS (Task 5.4) */}
        {activeTab === "reviews" ? (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-(--theme-border) pb-4 dark:border-(--theme-border)">
              <div>
                <h3 className="font-display text-xl font-bold text-ink dark:text-ink">
                  My Dish Reviews &amp; Ratings
                </h3>
                <p className="text-xs text-ink-700/60 dark:text-ink/60">
                  Reviews you have written about dishes you tried.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setReviewModalData({
                    dishId: 1,
                    dishName: "Classic Margherita Pizza",
                  })
                }
                className="btn-brand text-xs py-2! px-4! flex items-center gap-1.5"
              >
                <i className="ri-edit-line" /> Write a Review
              </button>
            </div>

            {userReviews.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-(--theme-border) p-10 text-center dark:border-(--theme-border)">
                <i className="ri-star-smile-line text-4xl text-ink-700/40 dark:text-ink/40" />
                <h3 className="mt-3 font-display text-lg font-bold text-ink dark:text-ink">
                  No reviews yet
                </h3>
                <p className="mt-1 text-xs text-ink-700/60 dark:text-ink/60">
                  Reviews you write will appear here.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {userReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="flex flex-col justify-between rounded-3xl border border-(--theme-border) bg-(--theme-surface) p-5 shadow-sm dark:border-(--theme-border) dark:bg-(--theme-surface) hover:border-brand/30 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-md bg-brand/10 px-2 py-0.5 text-[11px] font-bold text-brand dark:bg-brand/20 dark:text-brand-300">
                          {rev.dishName}
                        </span>
                        <div className="flex items-center gap-0.5 text-amber-500">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <i key={i} className="ri-star-fill text-xs" />
                          ))}
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-ink dark:text-ink/80 italic">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-(--theme-border) pt-3 text-[11px] text-ink-700/60 dark:border-(--theme-border) dark:text-ink/50">
                      <span className="font-bold text-ink dark:text-ink">
                        By: {rev.customerName}
                      </span>
                      <span>{rev.date || "Verified Diner"}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {/* TAB 4: ACCOUNT SETTINGS */}
        {activeTab === "profile" ? (
          <div className="max-w-2xl rounded-3xl border border-(--theme-border) bg-(--theme-surface) p-6 shadow-sm dark:border-(--theme-border) dark:bg-(--theme-surface)">
            <h3 className="font-display text-xl font-bold text-ink dark:text-ink">
              Profile &amp; Delivery Preferences
            </h3>
            <p className="mt-1 text-xs text-ink-700/60 dark:text-ink/60">
              Manage your personal info and default dining preferences.
            </p>

            {savedSuccess ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-(--theme-border) bg-(--theme-surface) p-3 text-xs font-bold text-brand">
                <i className="ri-checkbox-circle-fill text-base" /> Profile saved successfully!
              </div>
            ) : null}
            {profileError ? (
              <p role="alert" className="mt-4 rounded-xl bg-rose-500/10 p-3 text-xs font-semibold text-rose-600 dark:text-rose-300">
                {profileError}
              </p>
            ) : null}

            <form onSubmit={handleProfileSave} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink-700 dark:text-ink/80">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={user.name}
                    required
                    onChange={(e) => setProfileDraft({ ...user, name: e.target.value })}
                    className="w-full rounded-xl border border-(--theme-border) bg-(--theme-surface) p-2.5 text-sm text-ink outline-none focus:border-brand dark:border-(--theme-border) dark:bg-(--theme-page) dark:text-ink"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink-700 dark:text-ink/80">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    required
                    onChange={(e) => setProfileDraft({ ...user, email: e.target.value })}
                    className="w-full rounded-xl border border-(--theme-border) bg-(--theme-surface) p-2.5 text-sm text-ink outline-none focus:border-brand dark:border-(--theme-border) dark:bg-(--theme-page) dark:text-ink"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-ink-700 dark:text-ink/80">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={user.phone || ""}
                  onChange={(e) => setProfileDraft({ ...user, phone: e.target.value })}
                  className="w-full rounded-xl border border-(--theme-border) bg-(--theme-surface) p-2.5 text-sm text-ink outline-none focus:border-brand dark:border-(--theme-border) dark:bg-(--theme-page) dark:text-ink"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-ink-700 dark:text-ink/80">
                  Primary Delivery Address
                </label>
                <input
                  type="text"
                  value={user.address || ""}
                  onChange={(e) => setProfileDraft({ ...user, address: e.target.value })}
                  className="w-full rounded-xl border border-(--theme-border) bg-(--theme-surface) p-2.5 text-sm text-ink outline-none focus:border-brand dark:border-(--theme-border) dark:bg-(--theme-page) dark:text-ink"
                />
              </div>

              <div className="pt-2">
                <button type="submit" className="btn-brand py-2.5! px-6! text-sm!">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        ) : null}
      </Container>
    </div>
  );
};

export default UserDashboard;
