
import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  const [state, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const isSignUp = state === "Sign Up";

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const endpoint = isSignUp
        ? "/api/user/register"
        : "/api/user/login";

      const payload = isSignUp
        ? { name, email, password }
        : { email, password };

      const { data } = await axios.post(backendUrl + endpoint, payload);

      if (data.success) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        toast.success(
          isSignUp
            ? "Welcome to MediNova! Your account is ready."
            : "Welcome back to MediNova!"
        );
      } else {
        toast.error(data.message || "Something went wrong.");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to connect. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  const switchState = () => {
    setState(isSignUp ? "Login" : "Sign Up");
    setName("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
  };

  return (
    <div className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#F4F7FF] px-3 py-10 sm:px-6 lg:py-14">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-[#6558F5]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-[#38D9C5]/15 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white bg-white shadow-[0_25px_80px_rgba(16,26,56,0.12)] lg:grid-cols-2">

        {/* Left Branding Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#101A38] via-[#25265C] to-[#6558F5] p-10 text-white lg:flex xl:p-12">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#38D9C5]/10 blur-2xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-2xl font-bold text-[#38D9C5] backdrop-blur">
                M
              </div>
              <span className="text-2xl font-bold tracking-wide">
                MediNova
              </span>
            </div>

            <div className="mt-24">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#38D9C5]">
                Modern Healthcare
              </p>

              <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
                Your Health.
                <br />
                Our Priority.
                <br />
                <span className="text-[#38D9C5]">Always.</span>
              </h1>

              <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
                Connect with trusted doctors, book appointments effortlessly
                and take control of your healthcare journey.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-16 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#38D9C5]/20 text-xl text-[#38D9C5]">
                ✓
              </div>
              <div>
                <p className="font-semibold">Healthcare made simpler</p>
                <p className="mt-1 text-xs text-white/60">
                  Modern care. Connected to you.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col justify-center px-5 py-9 sm:px-10 sm:py-12 lg:px-12 xl:px-16">

          {/* Mobile Logo */}
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#101A38] to-[#6558F5] text-xl font-bold text-white">
              M
            </div>
            <span className="text-xl font-bold text-[#101A38]">
              Medi<span className="text-[#6558F5]">Nova</span>
            </span>
          </div>

          <div className="mb-7">
            <div className="mb-3 inline-flex rounded-full bg-[#F0EEFF] px-3 py-1.5 text-xs font-semibold text-[#6558F5]">
              {isSignUp ? "JOIN MEDINOVA" : "WELCOME BACK"}
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#101A38] sm:text-4xl">
              {isSignUp ? "Create Account" : "Welcome Back!"}
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              {isSignUp
                ? "Create your account and begin your journey towards better healthcare."
                : "Log in to manage your appointments and continue your healthcare journey."}
            </p>
          </div>

          <form onSubmit={onSubmitHandler} className="space-y-5">

            {isSignUp && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#101A38]">
                  Full Name
                </label>

                <div className="relative">
                  <svg
                    className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="8" r="4" strokeWidth="1.7" />
                    <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-[#101A38] outline-none transition placeholder:text-slate-400 focus:border-[#6558F5] focus:bg-white focus:ring-4 focus:ring-[#6558F5]/10"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#101A38]">
                Email Address
              </label>

              <div className="relative">
                <svg
                  className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth="1.7" />
                  <path d="m4 7 8 6 8-6" strokeWidth="1.7" strokeLinecap="round" />
                </svg>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-[#101A38] outline-none transition placeholder:text-slate-400 focus:border-[#6558F5] focus:bg-white focus:ring-4 focus:ring-[#6558F5]/10"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#101A38]">
                Password
              </label>

              <div className="relative">
                <svg
                  className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" strokeWidth="1.7" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" strokeWidth="1.7" strokeLinecap="round" />
                </svg>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm text-[#101A38] outline-none transition placeholder:text-slate-400 focus:border-[#6558F5] focus:bg-white focus:ring-4 focus:ring-[#6558F5]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#6558F5] transition hover:text-[#101A38]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6558F5] to-[#5145D9] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#6558F5]/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#6558F5]/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Please wait...
                </>
              ) : (
                <>
                  {isSignUp ? "Create My Account" : "Login to Account"}
                  <span className="text-lg transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </>
              )}
            </button>
          </form>

          <div className="my-7 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">OR</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <p className="text-center text-sm text-slate-500">
            {isSignUp
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={switchState}
              className="ml-1 font-bold text-[#6558F5] underline-offset-4 transition hover:text-[#101A38] hover:underline"
            >
              {isSignUp ? "Login here" : "Sign up"}
            </button>
          </p>

          <p className="mt-8 text-center text-xs leading-5 text-slate-400">
            By continuing, you agree to use MediNova's healthcare platform
            responsibly.
          </p>
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
