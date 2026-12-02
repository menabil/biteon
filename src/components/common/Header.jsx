"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/common/BrandMark";
import { siteConfig } from "@/constants/site";
import { ThemeToggle } from "@/components/common/ThemeProvider";
import { useAuth } from "@/context/AuthContext";
import { useStore } from "@/context/StoreContext";

const scrollToPageTop = () => {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
};

export const Header = () => {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isMenuPage = pathname === "/menu";
  const isAdminPage = pathname === "/admin";
  const isDashboardPage = pathname === "/dashboard";
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount, openCart } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const userMenuRef = useRef(null);

  // Sticky header background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close user dropdown on outside click
  useEffect(() => {
    const handleOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <>
      <header
        className={`site-header${isAuthPage ? " site-header-auth" : ""}${isMenuPage ? " site-header-menu" : ""}${isAdminPage ? " site-header-admin" : ""}${isDashboardPage ? " site-header-dashboard" : ""} transition-all duration-300 ${
          scrolled
            ? "is-scrolled shadow-lg backdrop-blur-md dark:bg-(--theme-page)/95"
            : "bg-transparent"
        }`}
      >
        <Container className="header-inner">
          <Link
            href="/"
            scroll={false}
            onClick={scrollToPageTop}
            className="site-logo"
            aria-label={`${siteConfig.name} home`}
          >
            <BrandMark />
            <span>
              {siteConfig.name}
              <small>FRESH &amp; DELICIOUS</small>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main navigation">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  scroll={false}
                  onClick={scrollToPageTop}
                  className={`transition-colors duration-200 ${
                    isActive
                      ? "active font-bold text-brand-300 dark:text-brand-300"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="header-actions">
            {/* User Login & Profile Icon */}
            <div className="relative desktop-action" ref={userMenuRef}>
              {isAuthenticated ? (
                <div>
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="flex items-center gap-1.5 rounded-full border border-(--theme-border) bg-ink/10 p-1 pr-2.5 text-white transition hover:bg-ink/20"
                    aria-label="User menu"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-xs font-bold text-(--theme-button-text) uppercase">
                      {user.name ? user.name[0] : "U"}
                    </span>
                    <span className="max-w-17.5 truncate text-xs font-semibold">
                      {user.name.split(" ")[0]}
                    </span>
                    <i className="ri-arrow-down-s-line text-xs" />
                  </button>

                  {/* Dropdown Menu */}
                  {userMenuOpen ? (
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-(--theme-border) bg-(--theme-surface) p-2 text-ink shadow-2xl backdrop-blur-xl dark:border-(--theme-border) z-50">
                      <div className="border-b border-(--theme-border) px-3 py-2 dark:border-(--theme-border)">
                        <p className="truncate text-xs font-bold">
                          {user.name}
                        </p>
                        <p className="truncate text-[11px] text-ink-700">
                          {user.email}
                        </p>
                        <span className="mt-1 inline-block rounded-md bg-soft-primary px-2 py-0.5 text-[10px] font-bold text-brand">
                          {user.role === "admin" ? "👑 Admin" : "👤 Customer"}
                        </span>
                      </div>

                      <div className="py-1">
                        <Link
                          href="/dashboard"
                          scroll={false}
                          onClick={() => {
                            setUserMenuOpen(false);
                            scrollToPageTop();
                          }}
                          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-ink hover:bg-soft-primary"
                        >
                          <i className="ri-user-smile-line text-sm" /> User
                          Dashboard
                        </Link>
                        <Link
                          href="/order-tracking"
                          scroll={false}
                          onClick={() => {
                            setUserMenuOpen(false);
                            scrollToPageTop();
                          }}
                          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-ink hover:bg-soft-primary"
                        >
                          <i className="ri-e-bike-2-line text-sm text-brand" />{" "}
                          Track Order
                        </Link>
                        {user.role === "admin" ? (
                          <Link
                            href="/admin"
                            scroll={false}
                            onClick={() => {
                              setUserMenuOpen(false);
                              scrollToPageTop();
                            }}
                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-brand hover:bg-soft-primary"
                          >
                            <i className="ri-dashboard-line text-sm" /> Admin
                            Portal
                          </Link>
                        ) : null}
                      </div>

                      <div className="border-t border-(--theme-border) pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setUserMenuOpen(false);
                          }}
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-ink/10"
                        >
                          <i className="ri-logout-box-r-line text-sm" /> Sign
                          Out
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  href="/login"
                  scroll={false}
                  onClick={scrollToPageTop}
                  className="header-icon"
                  aria-label="Sign in or register"
                  title="Sign In / Register"
                >
                  <i className="ri-user-3-line" />
                </Link>
              )}
            </div>

            {/* Order Cart Icon (Triggers Global Cart Drawer) */}
            <button
              type="button"
              onClick={openCart}
              className="header-icon relative"
              aria-label="View Order Cart Drawer"
              title="Your Shopping Cart"
            >
              <i className="ri-shopping-bag-3-line" />
              {cartCount > 0 ? (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand text-center text-[10px] font-extrabold leading-none text-(--theme-button-text)">
                  {cartCount}
                </span>
              ) : null}
            </button>

            <ThemeToggle />

            {/* Order Now button */}
            <Link
              href="/order"
              scroll={false}
              onClick={scrollToPageTop}
              className="btn-brand header-order flex items-center gap-1.5"
            >
              Order Now <i className="ri-arrow-right-line" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="header-icon mobile-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <i className={open ? "ri-close-line" : "ri-menu-line"} />
            </button>
          </div>
        </Container>

        {/* Mobile Navigation Drawer */}
        {open ? (
          <div className="mobile-nav">
            <Container className="mobile-nav-content">
              <nav className="mobile-nav-links" aria-label="Mobile navigation">
                {siteConfig.navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      scroll={false}
                      onClick={() => {
                        setOpen(false);
                        scrollToPageTop();
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`mobile-nav-link${isActive ? " is-active" : ""}`}
                    >
                      <span>{link.label}</span>
                      <i className="ri-arrow-right-s-line" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>

              <div className="mobile-nav-account">
                {isAuthenticated ? (
                  <>
                    <div className="mobile-nav-user">
                      <span className="mobile-nav-user-icon">
                        <i className="ri-user-smile-line" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <small>Signed in as</small>
                        <strong>{user.name}</strong>
                      </span>
                    </div>
                    <Link
                      href="/dashboard"
                      scroll={false}
                      onClick={() => {
                        setOpen(false);
                        scrollToPageTop();
                      }}
                      className="mobile-nav-account-link"
                    >
                      <span className="flex items-center gap-2">
                        <i className="ri-dashboard-line" /> User Dashboard
                      </span>
                      <i className="ri-arrow-right-s-line" />
                    </Link>
                    <Link
                      href="/order-tracking"
                      scroll={false}
                      onClick={() => {
                        setOpen(false);
                        scrollToPageTop();
                      }}
                      className="mobile-nav-account-link"
                    >
                      <span className="flex items-center gap-2">
                        <i className="ri-e-bike-2-line" /> Track Order
                      </span>
                      <i className="ri-arrow-right-s-line" />
                    </Link>
                    {user.role === "admin" ? (
                      <Link
                        href="/admin"
                        scroll={false}
                        onClick={() => {
                          setOpen(false);
                          scrollToPageTop();
                        }}
                        className="mobile-nav-account-link"
                      >
                        <span className="flex items-center gap-2">
                          <i className="ri-dashboard-line" /> Admin Portal
                        </span>
                        <i className="ri-arrow-right-s-line" />
                      </Link>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setOpen(false);
                      }}
                      className="mobile-nav-signout"
                    >
                      <i className="ri-logout-box-r-line" /> Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    scroll={false}
                    onClick={() => {
                      setOpen(false);
                      scrollToPageTop();
                    }}
                    className="mobile-nav-signin"
                  >
                    <span className="flex items-center gap-2">
                      <i className="ri-user-add-line" /> Sign In / Register
                    </span>
                    <i className="ri-arrow-right-s-line" />
                  </Link>
                )}
              </div>

              <div className="mobile-nav-actions">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openCart();
                  }}
                  className="mobile-nav-cart"
                >
                  <i className="ri-shopping-bag-3-line" /> Cart ({cartCount})
                </button>
                <Link
                  href="/order"
                  scroll={false}
                  onClick={() => {
                    setOpen(false);
                    scrollToPageTop();
                  }}
                  className="mobile-order-link"
                >
                  Order Now <i className="ri-arrow-right-line" />
                </Link>
              </div>
            </Container>
          </div>
        ) : null}
      </header>
    </>
  );
};

export default Header;
