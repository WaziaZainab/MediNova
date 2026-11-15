
import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#101A38] text-white mt-24">

      {/* Decorative background */}
      <div className="absolute -top-32 -left-20 w-80 h-80 bg-[#6558F5]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#38D9C5]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative md:mx-10 px-6 md:px-10 pt-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-12 pb-12">

          {/* Brand Section */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6558F5] to-[#38D9C5] flex items-center justify-center text-white text-xl font-bold group-hover:rotate-12 transition-transform duration-300">
              M
            </span>
            <span className="text-2xl font-bold tracking-wide">
              Medi<span className="text-[#38D9C5]">Nova</span>
            </span>
          </Link>

            <h2 className="text-2xl font-semibold mb-3">
              Modern care.{" "}
              <span className="text-[#38D9C5]">Connected to you.</span>
            </h2>

            <p className="text-gray-300 leading-7 max-w-md text-sm">
              Your health deserves the best care. Discover trusted doctors,
              explore medical specialities and book appointments with ease
              through MediNova.
            </p>

            <div className="flex items-center gap-3 mt-6">
              <span className="w-2 h-2 rounded-full bg-[#38D9C5] animate-pulse" />
              <span className="text-xs text-gray-400">
                Your trusted healthcare companion
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Quick Links
              <span className="block w-10 h-1 bg-[#38D9C5] rounded-full mt-2" />
            </h3>

            <ul className="flex flex-col gap-4 text-sm text-gray-300">
              <li>
                <Link className="hover:text-[#38D9C5] hover:translate-x-1 inline-block transition-all duration-300" to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#38D9C5] hover:translate-x-1 inline-block transition-all duration-300" to="/about">
                  About Us
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#38D9C5] hover:translate-x-1 inline-block transition-all duration-300" to="/doctors">
                  Find Doctors
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#38D9C5] hover:translate-x-1 inline-block transition-all duration-300" to="/contact">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Get In Touch
              <span className="block w-10 h-1 bg-[#38D9C5] rounded-full mt-2" />
            </h3>

            <ul className="flex flex-col gap-5 text-sm text-gray-300">
              <li className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#38D9C5]">
                  ✉
                </span>
                <span>Contact us through our website</span>
              </li>

              <li className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#38D9C5]">
                  ⌖
                </span>
                <span>Online Healthcare Platform</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>
            © {new Date().getFullYear()} MediNova. All rights reserved.
          </p>

          <p className="tracking-wide">
            Designed with <span className="text-[#38D9C5]">♥</span> for better healthcare
          </p>
        </div>

      </div>

      <style>{`
        footer {
          animation: footerFade 0.8s ease-out both;
        }

        @keyframes footerFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          footer { animation: none; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;

