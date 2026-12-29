"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase-browser";
import { registerWithoutEmail } from "@/app/auth/register-action";
import { useLanguage } from "@/lib/lang";
import { NEXT_COOKIE, safeNext } from "@/lib/next-path";
import { authErrorText, isEmailSendError, isUnconfirmed } from "@/lib/auth-errors";

export default function LoginPage() {
  const sq = useLanguage().lang === "sq";
  const [tab, setTab] = useState<"login" | "register" | "forgot">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(false);
  const [emailDelayed, setEmailDelayed] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({
    emri: "",
    mbiemri: "",
    email: "",
    telefoni: "",
    password: "",
  });

  async function handleLogin(e: { preventDefault(): void }) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error: err } = await supabase.auth.signInWithPassword({
      email: loginData.email,
      password: loginData.password,
    });
    if (isUnconfirmed(err)) {
      const { error: resendError } = await supabase.auth.resend({ type: "signup", email: loginData.email.trim() });
      setError(resendError
        ? (sq ? "Emaili yt nuk është konfirmuar ende dhe linku nuk u dërgua dot tani. Provo përsëri pas një ore." : "Your email is not confirmed yet and the link could not be sent now. Try again in an hour.")
        : (sq ? "Emaili yt nuk është konfirmuar ende. Të dërguam një link: hape dhe pastaj hyr përsëri." : "Your email is not confirmed yet. We sent you a link: open it and then sign in again."));
      setLoading(false);
      return;
    }
    if (err) {
      setError((sq ? "Email ose fjalëkalimi është i gabuar." : "The email or password is wrong."));
      setLoading(false);
      return;
    }
    // Hapje e plotë: shfletuesi mban mend që faqja e mbrojtur çonte te hyrja dhe do të kthehej këtu
    window.location.assign(safeNext(new URLSearchParams(window.location.search).get("next")) ?? "/profili");
  }

  async function handleRegister(e: { preventDefault(): void }) {
    e.preventDefault();
    // Pas konfirmimit të emailit kthehet te mësimi që donte të hapte
    const next = safeNext(new URLSearchParams(window.location.search).get("next"));
    if (next) document.cookie = `${NEXT_COOKIE}=${encodeURIComponent(next)}; path=/; max-age=86400; samesite=lax`;
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error: err } = await supabase.auth.signUp({
      email: regData.email,
      password: regData.password,
      options: {
        data: {
          emri: regData.emri,
          mbiemri: regData.mbiemri,
          telefoni: regData.telefoni,
        },
      },
    });
    if (isEmailSendError(err)) {
      const reg = await registerWithoutEmail(regData.email, regData.password, {
        emri: regData.emri, mbiemri: regData.mbiemri, telefoni: regData.telefoni,
      });
      setLoading(false);
      if (!reg.userId) { setError(reg.error ?? "Regjistrimi dështoi."); return; }
      setEmailDelayed(true);
      setRegistered(true);
      return;
    }
    if (err) {
      setError(authErrorText(err));
      setLoading(false);
      return;
    }
    setRegistered(true);
    setLoading(false);
  }

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent";
  const labelClass =
    "text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1 block";

  async function handleForgot(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    await supabase.auth.resetPasswordForEmail(forgotEmail, {
      redirectTo: `${window.location.origin}/auth/confirm`,
    });
    setLoading(false);
    setResetSent(true);
  }

  if (registered) return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-10 text-center">
        <div className="text-5xl mb-4">📧</div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">{emailDelayed ? (sq ? "Llogaria u krijua" : "Account created") : (sq ? "Kontrollo emailin tënd" : "Check your email")}</h2>
        <p className="text-gray-500 text-sm">
          {emailDelayed ? (
            <>{sq ? "Emaili i konfirmimit nuk niset dot tani. Provo të hysh pas një ore dhe do të provojmë ta dërgojmë përsëri te" : "The confirmation email cannot be sent right now. Try to sign in after an hour and we will try again to send it to"} <strong>{regData.email}</strong>.</>
          ) : (
            <>{sq ? "Dërguam një link konfirmimi te" : "We sent a confirmation link to"} <strong>{regData.email}</strong>.<br />
            {sq ? "Kliko linkun për të aktivizuar llogarinë." : "Click the link to activate your account."}</>
          )}
        </p>
        {!emailDelayed && <p className="text-xs text-gray-400 mt-4">{sq ? "Nuk e gjen? Kontrollo edhe Spam/Junk." : "Can't find it? Check Spam/Junk too."}</p>}
      </div>
    </div>
  );

  if (tab === "forgot") return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        {resetSent ? (
          <div className="text-center">
            <div className="text-4xl mb-3">📧</div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">{sq ? "Kontrollo emailin" : "Check your email"}</h2>
            <p className="text-sm text-gray-500">{sq ? "Dërguam linkun e resetimit te" : "We sent the reset link to"} <strong>{forgotEmail}</strong>.</p>
            <p className="text-xs text-gray-400 mt-2">{sq ? "Nuk e gjen? Kontrollo Spam/Junk." : "Can't find it? Check Spam/Junk."}</p>
            <button onClick={() => { setTab("login"); setResetSent(false); }} className="mt-5 text-sm text-green-600 font-semibold hover:underline">
              {sq ? "← Kthehu te hyrja" : "← Back to sign in"}
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-lg font-bold text-gray-900 mb-1">{sq ? "Harrove fjalëkalimin?" : "Forgot your password?"}</h2>
            <p className="text-sm text-gray-400 mb-6">{sq ? "Fut emailin dhe do të dërgojmë linkun e resetimit." : "Enter your email and we will send a reset link."}</p>
            <form onSubmit={handleForgot} className="flex flex-col gap-4">
              <input type="email" required value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="emri@email.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500" />
              {error && <p className="text-red-500 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}
              <button type="submit" disabled={loading} className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors">
                {loading ? (sq ? "Duke dërguar…" : "Sending…") : (sq ? "Dërgo Linkun" : "Send the link")}
              </button>
              <button type="button" onClick={() => setTab("login")} className="text-sm text-gray-400 hover:underline">
                {sq ? "← Kthehu te hyrja" : "← Back to sign in"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
                <rect x="9" y="11" width="14" height="10" rx="2" />
                <circle cx="12" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
              </svg>
            </div>
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">
              Mjet<span className="text-green-500">Market</span>
            </span>
          </Link>
          <p className="text-gray-500 text-sm mt-2">
            {tab === "login" ? (sq ? "Hyr në llogarinë tënde" : "Sign in to your account") : (sq ? "Krijo një llogari të re" : "Create a new account")}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => { setTab("login"); setError(""); }}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 ${tab === "login" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              {sq ? "Hyr" : "Sign in"}
            </button>
            <button
              onClick={() => { setTab("register"); setError(""); }}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 ${tab === "register" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              {sq ? "Regjistrohu" : "Sign up"}
            </button>
          </div>

          {error && (
            <p className="text-red-500 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">
              {error}
            </p>
          )}

          {tab === "login" ? (
            <form className="flex flex-col gap-4" onSubmit={handleLogin}>
              <div>
                <label htmlFor="login-email" className={labelClass}>Email</label>
                <input id="login-email" type="email" required placeholder="emri@email.com" className={inputClass}
                  value={loginData.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} />
              </div>
              <div>
                <label htmlFor="login-password" className={labelClass}>{sq ? "Fjalëkalimi" : "Password"}</label>
                <input id="login-password" type="password" required placeholder="••••••••" className={inputClass}
                  value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} />
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors mt-1">
                {loading ? (sq ? "Duke hyrë..." : "Signing in...") : (sq ? "Hyr" : "Sign in")}
              </button>
              <button type="button" onClick={() => { setTab("forgot"); setError(""); }}
                className="w-full text-center text-xs text-gray-400 hover:text-green-600 mt-2 transition-colors">
                {sq ? "Harrove fjalëkalimin?" : "Forgot your password?"}
              </button>
            </form>
          ) : (
            <form className="flex flex-col gap-4" onSubmit={handleRegister}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="reg-emri" className={labelClass}>{sq ? "Emri" : "First name"}</label>
                  <input id="reg-emri" type="text" required placeholder={sq ? "Emri" : "First name"} className={inputClass}
                    value={regData.emri} onChange={(e) => setRegData({ ...regData, emri: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="reg-mbiemri" className={labelClass}>{sq ? "Mbiemri" : "Last name"}</label>
                  <input id="reg-mbiemri" type="text" required placeholder={sq ? "Mbiemri" : "Last name"} className={inputClass}
                    value={regData.mbiemri} onChange={(e) => setRegData({ ...regData, mbiemri: e.target.value })} />
                </div>
              </div>
              <div>
                <label htmlFor="reg-email" className={labelClass}>Email</label>
                <input id="reg-email" type="email" required placeholder="emri@email.com" className={inputClass}
                  value={regData.email} onChange={(e) => setRegData({ ...regData, email: e.target.value })} />
              </div>
              <div>
                <label htmlFor="reg-telefoni" className={labelClass}>{sq ? "Numri i telefonit" : "Phone number"}</label>
                <input id="reg-telefoni" type="tel" placeholder="+355 69 000 0000" className={inputClass}
                  value={regData.telefoni} onChange={(e) => setRegData({ ...regData, telefoni: e.target.value })} />
              </div>
              <div>
                <label htmlFor="reg-password" className={labelClass}>{sq ? "Fjalëkalimi" : "Password"}</label>
                <input id="reg-password" type="password" required minLength={8} placeholder={sq ? "Minimum 8 karaktere" : "At least 8 characters"} className={inputClass}
                  value={regData.password} onChange={(e) => setRegData({ ...regData, password: e.target.value })} />
              </div>
              <div className="flex items-start gap-2 text-xs text-gray-500">
                <input id="reg-terms" type="checkbox" required className="accent-green-500 mt-0.5" />
                <label htmlFor="reg-terms">
                  {sq ? "Pranoj" : "I accept the"} <Link href="/kushtet" className="text-green-600 hover:underline">{sq ? "Kushtet" : "Terms"}</Link> {sq ? "dhe" : "and"} <Link href="/privatesia" className="text-green-600 hover:underline">{sq ? "Privatësinë" : "Privacy Policy"}</Link>
                </label>
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors mt-1">
                {loading ? (sq ? "Duke u regjistruar..." : "Signing up...") : (sq ? "Regjistrohu" : "Sign up")}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          {tab === "login" ? (
            <><span>{sq ? "Nuk ke llogari? " : "No account yet? "}</span><button onClick={() => setTab("register")} className="text-green-600 hover:underline font-medium">{sq ? "Regjistrohu" : "Sign up"}</button></>
          ) : (
            <><span>{sq ? "Ke llogari? " : "Have an account? "}</span><button onClick={() => setTab("login")} className="text-green-600 hover:underline font-medium">{sq ? "Hyr" : "Sign in"}</button></>
          )}
        </p>
      </div>
    </div>
  );
}
