"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Lock,
  User,
  Building2,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  LogOut,
} from "lucide-react";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingUser, setCheckingUser] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    college: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setCurrentUser(data.user || null))
      .catch(() => setCurrentUser(null))
      .finally(() => setCheckingUser(false));
  }, []);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setSuccess("");
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  // Simple password strength indicator for Sign Up mode
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { label: "", color: "bg-slate-200", width: "w-0" };
    if (pwd.length < 6) return { label: "Too short", color: "bg-red-500", width: "w-1/3" };
    if (pwd.length < 10) return { label: "Good", color: "bg-amber-500", width: "w-2/3" };
    return { label: "Strong", color: "bg-emerald-500", width: "w-full" };
  };

  const strength = getPasswordStrength(form.password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (mode === "signup" && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
      const payload =
        mode === "login"
          ? { email: form.email, password: form.password }
          : {
              fullName: form.fullName,
              college: form.college,
              email: form.email,
              password: form.password,
            };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setSuccess(data.message || "Success!");
      setCurrentUser(data.user);
      router.refresh();
      setTimeout(() => {
        router.push("/scholarships");
      }, 900);
    } catch {
      setError("Unable to reach server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setCurrentUser(null);
    setSuccess("");
    router.refresh();
  };

  if (checkingUser) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center">
        <Loader2 className="animate-spin text-[#172554]" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 via-blue-50/40 to-emerald-50/30 py-10 px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden grid md:grid-cols-5 animate-fade-in">
        {/* Left branding panel */}
        <div className="md:col-span-2 bg-[#172554] text-white p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-44 h-44 bg-emerald-500/15 rounded-full blur-2xl" />
          <div className="absolute -left-12 -bottom-12 w-44 h-44 bg-blue-400/15 rounded-full blur-2xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <Logo size={40} />
              <div>
                <p className="font-bold text-lg leading-none">
                  Scholar<span className="text-emerald-400">Shield</span>
                </p>
                <p className="text-[10px] text-blue-300 uppercase tracking-widest mt-1">
                  Student Portal
                </p>
              </div>
            </div>

            <h1 className="text-2xl font-bold leading-snug mb-3">
              {currentUser
                ? `Welcome back, ${currentUser.fullName.split(" ")[0]}!`
                : mode === "login"
                ? "Sign in to your Student Account"
                : "Create your Free Student Account"}
            </h1>
            <p className="text-blue-200 text-sm leading-relaxed">
              {mode === "login"
                ? "Access verified 2026–27 Indian scholarships, check scam alerts, and manage your saved list."
                : "Join ScholarShield to verify scholarship offers and protect yourself from fake portal scams."}
            </p>
          </div>

          <div className="relative z-10 space-y-3 mt-8 pt-6 border-t border-white/15 text-xs text-blue-100">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
              <span>PostgreSQL-backed secure authentication</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
              <span>Real-time login activity & audit logging</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
              <span>Instant access to 2026–27 verified schemes</span>
            </div>
          </div>
        </div>

        {/* Right dynamic form panel */}
        <div className="md:col-span-3 p-7 sm:p-10 flex flex-col justify-center">
          {currentUser ? (
            <div className="text-center space-y-5 py-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 size={32} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Signed in as {currentUser.fullName}
                </h2>
                <p className="text-sm text-slate-500 mt-1">{currentUser.email}</p>
                {currentUser.college && (
                  <p className="text-xs text-slate-400 mt-0.5">{currentUser.college}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                <Link
                  href="/scholarships"
                  className="inline-flex items-center justify-center gap-2 bg-[#172554] hover:bg-blue-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                >
                  Browse Scholarships
                  <ArrowRight size={16} />
                </Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-100 text-slate-700 text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Mode Switcher */}
              <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className={`py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    mode === "login"
                      ? "bg-white text-[#172554] shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className={`py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    mode === "signup"
                      ? "bg-white text-[#172554] shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {error && (
                <div className="mb-4 flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="mb-4 flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-3 rounded-xl">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User
                          size={17}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={form.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Ashwani Kumar"
                          className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        College / University
                      </label>
                      <div className="relative">
                        <Building2
                          size={17}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          type="text"
                          name="college"
                          value={form.college}
                          onChange={handleChange}
                          placeholder="e.g. Delhi Technological University"
                          className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="student@college.edu"
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      required
                      minLength={6}
                      value={form.password}
                      onChange={handleChange}
                      placeholder={
                        mode === "signup" ? "Minimum 6 characters" : "Enter your password"
                      }
                      className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>

                  {mode === "signup" && form.password && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-300 ${strength.color} ${strength.width}`} />
                      </div>
                      <span className="text-[11px] font-medium text-slate-500">
                        {strength.label}
                      </span>
                    </div>
                  )}
                </div>

                {mode === "signup" && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Confirm Password *
                    </label>
                    <div className="relative">
                      <Lock
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="confirmPassword"
                        required
                        value={form.confirmPassword}
                        onChange={handleChange}
                        placeholder="Re-enter your password"
                        className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-white font-bold text-sm py-3 rounded-xl transition-all shadow-md hover:shadow-emerald-500/25 cursor-pointer mt-2"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      {mode === "login" ? "Signing in..." : "Creating account..."}
                    </>
                  ) : (
                    <>
                      {mode === "login" ? "Sign In" : "Create Account"}
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <p className="text-center text-xs text-slate-500 mt-6">
                {mode === "login" ? (
                  <>
                    Don&apos;t have an account?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("signup")}
                      className="text-emerald-600 font-semibold hover:underline cursor-pointer"
                    >
                      Sign Up free
                    </button>
                  </>
                ) : (
                  <>
                    Already registered?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      className="text-emerald-600 font-semibold hover:underline cursor-pointer"
                    >
                      Sign In here
                    </button>
                  </>
                )}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
