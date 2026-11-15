
import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden flex flex-col md:flex-row items-center bg-gradient-to-br from-[#101A38] via-[#24265B] to-[#5145D9] rounded-[28px] px-7 sm:px-12 md:px-14 lg:px-16 my-20 md:mx-10 shadow-2xl shadow-[#6558F5]/20">

      {/* Background Effects */}
      <div className="absolute -top-24 -left-20 w-72 h-72 bg-[#6558F5]/40 rounded-full blur-[90px]" />
      <div className="absolute bottom-0 right-20 w-64 h-64 bg-[#38D9C5]/20 rounded-full blur-[90px]" />

      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-32 h-32 border border-white/10 rounded-full animate-spin-slow hidden md:block" />
      <div className="absolute top-16 right-16 w-20 h-20 border border-[#38D9C5]/30 rounded-full hidden md:block" />

      {/* Left Side */}
      <div className="relative z-10 flex-1 py-12 sm:py-16 md:py-20 lg:py-24">

        <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-[#38D9C5] text-xs sm:text-sm font-medium px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-[#38D9C5] rounded-full animate-pulse" />
          YOUR HEALTH, OUR PRIORITY
        </span>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-xl">
          Your Health Journey
          <span className="block text-[#38D9C5] mt-2">
            Starts With Us.
          </span>
        </h2>

        <p className="text-gray-300 text-sm sm:text-base mt-5 max-w-md leading-7">
          Connect with trusted healthcare professionals and book your
          appointment effortlessly. Better care is just one click away.
        </p>

        <button
          onClick={() => {
            navigate("/login");
            scrollTo(0, 0);
          }}
          className="group flex items-center gap-3 bg-white text-[#5145D9] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full mt-8 shadow-xl hover:bg-[#38D9C5] hover:text-[#101A38] hover:-translate-y-1 transition-all duration-300"
        >
          Book Your Appointment
          <span className="text-lg group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>
        </button>

        <div className="flex items-center gap-5 mt-8 text-xs text-gray-300">
          <span>✓ Trusted Doctors</span>
          <span>✓ Easy Booking</span>
        </div>
      </div>

      {/* Right Side */}
      <div className="relative z-10 hidden md:flex md:w-[43%] lg:w-[370px] self-end justify-center items-end">
        <div className="absolute bottom-10 w-64 h-64 bg-[#38D9C5]/20 rounded-full blur-3xl" />

        <img
          className="relative w-full max-w-md object-contain origin-bottom animate-banner-doctor"
          src={assets.appointment_img}
          alt="Book a doctor appointment"
        />
      </div>

      <style>{`
        @keyframes bannerDoctor {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-banner-doctor {
          animation: bannerDoctor 4s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spinSlow 18s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-banner-doctor,
          .animate-spin-slow {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Banner;

