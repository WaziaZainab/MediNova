
import React, { useContext, useState } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { DoctorContext } from "../context/DoctorContext";

const Login = () => {
  const [state, setState] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { setAToken, backendUrl } = useContext(AdminContext);
  const { setDToken } = useContext(DoctorContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);

      if (state === "Admin") {
        const { data } = await axios.post(
          backendUrl + "/api/admin/login",
          { email, password }
        );

        if (data.success) {
          localStorage.setItem("aToken", data.token);
          setAToken(data.token);
          toast.success("Admin login successful!");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(
          backendUrl + "/api/doctor/login",
          { email, password }
        );

        if (data.success) {
          localStorage.setItem("dToken", data.token);
          setDToken(data.token);
          toast.success("Doctor login successful!");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const switchRole = () => {
    setState(state === "Admin" ? "Doctor" : "Admin");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="relative flex min-h-[calc(100vh-70px)] w-full items-center justify-center overflow-hidden bg-[#F4F7FF] px-4 py-8 sm:px-6">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full bg-[#6558F5]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-[#38D9C5]/15 blur-3xl" />

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl border border-white bg-white shadow-2xl shadow-indigo-200/50 lg:grid lg:grid-cols-2">

        {/* Left Side */}
        <div className="relative hidden min-h-[580px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#101A38] via-[#292B70] to-[#6558F5] p-10 text-white lg:flex xl:p-12">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#38D9C5]/10 blur-2xl" />
          <div className="absolute right-10 top-32 h-32 w-32 rounded-full border border-white/10" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl font-bold backdrop-blur">
                M
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-wide">
                  MediNova
                </h1>
                <p className="text-xs text-white/60">
                  Modern care. Connected to you.
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#38D9C5]">
              HEALTHCARE MANAGEMENT
            </span>

            <h2 className="mt-7 text-4xl font-bold leading-tight xl:text-5xl">
              Better Care.
              <br />
              Smarter
              <br />
              <span className="text-[#38D9C5]">Management.</span>
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              A smarter healthcare experience for doctors and administrators.
              Manage appointments, patients and healthcare services with ease.
            </p>

            <div className="mt-9 flex items-center gap-3">
              <div className="h-1 w-10 rounded-full bg-[#38D9C5]" />
              <div className="h-1 w-5 rounded-full bg-white/30" />
              <div className="h-1 w-5 rounded-full bg-white/30" />
            </div>
          </div>

          <p className="relative z-10 text-xs text-white/50">
            © {new Date().getFullYear()} MediNova. All rights reserved.
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center px-5 py-9 sm:px-10 sm:py-12 lg:px-10 xl:px-14">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-8 text-center lg:hidden">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#101A38] to-[#6558F5] text-2xl font-bold text-white shadow-lg">
                M
              </div>
              <h1 className="mt-3 text-2xl font-bold text-[#101A38]">
                MediNova
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Modern care. Connected to you.
              </p>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#6558F5]">
                Welcome Back
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#101A38] sm:text-4xl">
                {state} Login
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Sign in to access your MediNova {state.toLowerCase()} account.
              </p>
            </div>

            {/* Role Selector */}
            <div className="mb-7 grid grid-cols-2 rounded-xl bg-[#F4F7FF] p-1">
              <button
                type="button"
                onClick={() => setState("Admin")}
                className={`rounded-lg py-3 text-sm font-semibold transition-all duration-300 ${
                  state === "Admin"
                    ? "bg-gradient-to-r from-[#6558F5] to-[#403B9C] text-white shadow-md"
                    : "text-gray-500 hover:text-[#6558F5]"
                }`}
              >
                Admin
              </button>

              <button
                type="button"
                onClick={() => setState("Doctor")}
                className={`rounded-lg py-3 text-sm font-semibold transition-all duration-300 ${
                  state === "Doctor"
                    ? "bg-gradient-to-r from-[#6558F5] to-[#403B9C] text-white shadow-md"
                    : "text-gray-500 hover:text-[#6558F5]"
                }`}
              >
                Doctor
              </button>
            </div>

            {/* Form */}
            <form onSubmit={onSubmitHandler} className="space-y-5">

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#101A38]">
                  Email Address
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="username"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm text-[#101A38] outline-none transition placeholder:text-gray-400 focus:border-[#6558F5] focus:ring-4 focus:ring-[#6558F5]/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#101A38]">
                  Password
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>
                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-14 text-sm text-[#101A38] outline-none transition placeholder:text-gray-400 focus:border-[#6558F5] focus:ring-4 focus:ring-[#6558F5]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#6558F5] hover:text-[#403B9C]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-[#6558F5] to-[#403B9C] py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing In..." : `Login as ${state}`}
              </button>
            </form>

            {/* Switch Role */}
            <div className="mt-7 text-center text-sm text-gray-500">
              {state === "Admin"
                ? "Are you a doctor?"
                : "Are you an administrator?"}

              <button
                type="button"
                onClick={switchRole}
                className="ml-2 font-bold text-[#6558F5] underline decoration-transparent underline-offset-4 transition hover:decoration-[#6558F5]"
              >
                Login here
              </button>
            </div>

            <p className="mt-8 text-center text-[11px] text-gray-400 lg:hidden">
              © {new Date().getFullYear()} MediNova. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .relative.z-10 {
            animation: loginEnter 0.6s ease-out both;
          }

          @keyframes loginEnter {
            from {
              opacity: 0;
              transform: translateY(15px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }
      `}</style>
    </div>
  );
};

export default Login;

