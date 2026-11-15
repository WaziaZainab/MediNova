
import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <div className="py-10">

      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-xs font-semibold tracking-[4px] uppercase text-[#6558F5] mb-3">
          We are here for you
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#101A38]">
          Get in <span className="text-[#6558F5]">Touch</span>
        </h1>

        <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto leading-6">
          Have questions or need assistance? Our team is here to help you
          make your healthcare journey easier.
        </p>
      </div>

      {/* Contact Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">

        {/* Image */}
        <div className="relative group">
          <div className="absolute -inset-3 bg-gradient-to-br from-[#6558F5]/20 to-[#38D9C5]/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-500" />

          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img
              className="w-full h-[350px] md:h-[430px] object-cover group-hover:scale-105 transition-transform duration-700"
              src={assets.contact_image}
              alt="Contact MediNova"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#101A38]/50 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-2xl font-bold">
                Your Health Matters.
              </p>
              <p className="text-sm text-white/80 mt-2">
                We're committed to making quality healthcare accessible.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div className="flex flex-col gap-7">

          <div>
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#6558F5] mb-2">
              Contact Information
            </p>
            <h2 className="text-2xl font-bold text-[#101A38]">
              Let's Connect
            </h2>
            <p className="text-sm text-gray-500 mt-3 leading-6">
              Whether you need help booking an appointment or have a general
              question, explore the options below.
            </p>
          </div>

          {/* Online Platform */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#F5F6FF] border border-[#6558F5]/10 hover:border-[#6558F5]/40 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#6558F5]/10 flex items-center justify-center text-2xl">
              🌐
            </div>
            <div>
              <h3 className="font-bold text-[#101A38]">
                Online Healthcare Platform
              </h3>
              <p className="text-sm text-gray-500 mt-1 leading-6">
                Browse doctors and manage your appointments directly through
                MediNova.
              </p>
              <Link
                to="/doctors"
                className="inline-block text-sm font-semibold text-[#6558F5] mt-2 hover:text-[#38BFAF] transition-colors"
              >
                Find a Doctor →
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#F0FCFA] border border-[#38D9C5]/20 hover:border-[#38D9C5]/60 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#38D9C5]/15 flex items-center justify-center text-2xl">
              💬
            </div>
            <div>
              <h3 className="font-bold text-[#101A38]">
                Need Assistance?
              </h3>
              <p className="text-sm text-gray-500 mt-1 leading-6">
                Visit our platform to explore available services and
                appointment options.
              </p>
              <Link
                to="/"
                className="inline-block text-sm font-semibold text-[#159F91] mt-2 hover:text-[#6558F5] transition-colors"
              >
                Explore MediNova →
              </Link>
            </div>
          </div>

          {/* Careers */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#101A38] to-[#252D59] text-white shadow-xl shadow-[#101A38]/10 hover:-translate-y-1 transition-transform duration-300">
            <p className="text-xs tracking-[2px] uppercase text-[#38D9C5] font-semibold">
              Grow With Us
            </p>

            <h3 className="text-xl font-bold mt-2">
              Careers at MediNova
            </h3>

            <p className="text-sm text-gray-300 mt-2 leading-6">
              Interested in contributing to better digital healthcare?
              We'd love to hear from you.
            </p>

            <a
              href="mailto:careers@medinova.example"
              className="inline-flex mt-5 px-6 py-3 rounded-full bg-[#38D9C5] text-[#101A38] text-sm font-semibold hover:bg-white transition-colors duration-300"
            >
              Get in Touch →
            </a>
          </div>

        </div>
      </div>

      {/* Bottom Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#6558F5] to-[#8176FF] p-8 md:p-12 text-center text-white">
        <div className="absolute -top-16 -right-10 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-16 -left-10 w-48 h-48 rounded-full bg-[#38D9C5]/20 blur-2xl" />

        <div className="relative">
          <h2 className="text-2xl md:text-3xl font-bold">
            Better Healthcare Starts Here
          </h2>

          <p className="text-sm text-white/80 mt-3 max-w-xl mx-auto leading-6">
            Take the next step towards convenient healthcare. Find the right
            specialist and schedule your appointment today.
          </p>

          <Link
            to="/doctors"
            className="inline-block mt-7 px-8 py-3 rounded-full bg-white text-[#6558F5] font-semibold text-sm hover:bg-[#38D9C5] hover:text-[#101A38] transition-all duration-300 hover:scale-105"
          >
            Book an Appointment
          </Link>
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          * {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>

    </div>
  );
};

export default Contact;

