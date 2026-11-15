
import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import { useNavigate } from "react-router-dom";
import { DoctorContext } from "../context/DoctorContext";

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);
  const { dToken, setDToken } = useContext(DoctorContext);

  const navigate = useNavigate();

  const logout = () => {
    if (aToken) {
      setAToken("");
      localStorage.removeItem("aToken");
    }

    if (dToken) {
      setDToken("");
      localStorage.removeItem("dToken");
    }

    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 px-3 py-3 backdrop-blur-xl sm:px-5 md:px-7 lg:px-10">
      <style>{`
        @keyframes navbarFade {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .navbar-animate {
          animation: navbarFade .5s ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .navbar-animate {
            animation: none;
          }
        }
      `}</style>

      <div className="navbar-animate mx-auto flex w-full max-w-[1600px] min-w-0 items-center justify-between gap-2 sm:gap-4">

        {/* Logo and Brand */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex min-w-0 shrink items-center gap-2 text-left transition-opacity hover:opacity-80 sm:gap-3"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#101A38] to-[#6558F5] shadow-md shadow-violet-200/60 transition-transform duration-300 hover:scale-105 sm:h-11 sm:w-11">
            <span className="text-lg font-extrabold text-white sm:text-xl">
              M
            </span>
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-base font-extrabold tracking-tight text-[#101A38] sm:text-xl md:text-2xl">
              Medi<span className="text-[#6558F5]">Nova</span>
            </h1>

            <p className="hidden text-[9px] font-medium tracking-[0.14em] text-slate-400 sm:block md:text-[10px] md:tracking-[0.18em]">
              MODERN CARE. CONNECTED TO YOU.
            </p>
          </div>
        </button>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3 md:gap-5">

          {/* Role Badge */}
          <div className="flex items-center gap-1.5 rounded-full border border-violet-100 bg-violet-50 px-2 py-1.5 sm:gap-2 sm:px-3 sm:py-2 md:px-4">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38D9C5] shadow-[0_0_8px_#38D9C5] sm:h-2 sm:w-2" />

            <span className="whitespace-nowrap text-[10px] font-semibold text-[#6558F5] sm:text-xs">
              {aToken ? (
                <>
                  <span className="sm:hidden">Admin</span>
                  <span className="hidden sm:inline">Administrator</span>
                </>
              ) : (
                "Doctor"
              )}
            </span>
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={logout}
            className="group flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#101A38] px-3 py-2 text-[11px] font-semibold text-white shadow-md shadow-slate-300/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6558F5] hover:shadow-lg hover:shadow-violet-200 sm:gap-2 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-xs md:px-6 md:text-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 sm:h-4 sm:w-4"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>

            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
