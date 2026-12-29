"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import type { User } from "@supabase/supabase-js";
import { useLanguage } from "@/lib/lang";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, t } = useLanguage();

  const links = [
    { href: "/",             label: t.nav.home },
    { href: "/kerko",        label: t.nav.search },
    { href: "/pjese-kembimi",label: t.nav.parts },
    { href: "/kontrollo",    label: t.nav.vin },
    { href: "/akademia",     label: t.nav.academy, isNew: true },
    { href: "/blog",         label: t.nav.blog },
    { href: "/faq",          label: t.nav.faq },
    { href: "/kontakti",     label: t.nav.contact },
  ];

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <nav className="bg-white text-gray-800 border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
              <rect x="9" y="11" width="14" height="10" rx="2" />
              <circle cx="12" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
            </svg>
          </div>
          <span className="text-lg font-extrabold tracking-tight text-gray-900">
            Mjet<span className="text-green-500">Market</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-6 text-sm text-gray-500">
          {links.map((l) => (
            <li key={l.href} className={l.isNew ? "hidden lg:block" : ""}>
              <Link href={l.href} className={`hover:text-gray-900 transition-colors font-medium ${pathname === l.href ? "text-green-600" : ""}`}>
                {l.label}
                {l.isNew && <span className="hidden xl:inline ml-1.5 whitespace-nowrap rounded-full bg-green-100 px-1.5 py-0.5 text-[11px] font-bold text-green-800">{t.nav.isNew}</span>}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3 shrink-0">
          {/* SQ / EN toggle */}
          <button
            onClick={() => setLang(lang === "sq" ? "en" : "sq")}
            className="hidden md:flex items-center text-xs font-bold text-gray-400 hover:text-gray-700 transition-colors gap-0.5"
          >
            <span className={lang === "sq" ? "text-green-600" : ""}>SQ</span>
            <span className="mx-0.5">/</span>
            <span className={lang === "en" ? "text-green-600" : ""}>EN</span>
          </button>

          <Link
            href={user ? "/profili/shto-mjet" : "/shto-mjet"}
            className="hidden sm:block bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors duration-200"
          >
            {t.nav.addListing}
          </Link>
          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link
                href="/profili"
                className="flex w-9 h-9 rounded-xl border border-green-500 items-center justify-center text-green-500 transition-colors duration-200"
                title={t.nav.myProfile}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                title={t.nav.logout}
              >
                {t.nav.logout}
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden md:flex w-9 h-9 rounded-xl border border-gray-200 hover:border-green-500 items-center justify-center text-gray-500 hover:text-green-500 transition-colors duration-200"
              title={t.nav.login}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </Link>
          )}

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
            aria-label="Menu"
          >
            {open ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Side Drawer Overlay */}
      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Side Drawer */}
      <div className={`md:hidden fixed top-0 left-0 h-full w-72 bg-white z-50 flex flex-col transition-transform duration-300 ease-in-out ${open ? "translate-x-0 shadow-2xl" : "-translate-x-full"}`}>
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-gray-100 shrink-0">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
                <rect x="9" y="11" width="14" height="10" rx="2" />
                <circle cx="12" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
              </svg>
            </div>
            <span className="text-lg font-extrabold tracking-tight text-gray-900">
              Mjet<span className="text-green-500">Market</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            {/* SQ/EN toggle mobile */}
            <button
              onClick={() => setLang(lang === "sq" ? "en" : "sq")}
              className="text-xs font-bold text-gray-400 hover:text-gray-700 transition-colors"
            >
              <span className={lang === "sq" ? "text-green-600" : ""}>SQ</span>
              <span className="mx-0.5">/</span>
              <span className={lang === "en" ? "text-green-600" : ""}>EN</span>
            </button>
            <button
              onClick={() => setOpen(false)}
              className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
              aria-label={t.nav.closeMenu}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-1 px-3 py-4 flex-1 overflow-y-auto">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${pathname === l.href ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}
            >
              {l.label}
              {l.isNew && <span className="ml-1.5 rounded-full bg-green-100 px-1.5 py-0.5 text-[11px] font-bold text-green-800">{t.nav.isNew}</span>}
            </Link>
          ))}
        </div>

        {/* Bottom actions */}
        <div className="px-3 py-4 border-t border-gray-100 flex flex-col gap-2 shrink-0">
          {user ? (
            <>
              <Link
                href="/profili"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
                {t.nav.myProfile}
              </Link>
              <button
                onClick={() => { setOpen(false); handleLogout(); }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
              >
                {t.nav.logout}
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
              {t.nav.login}
            </Link>
          )}
          <Link
            href={user ? "/profili/shto-mjet" : "/shto-mjet"}
            onClick={() => setOpen(false)}
            className="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors text-center"
          >
            {t.nav.addListing}
          </Link>
        </div>
      </div>
    </nav>
  );
}
