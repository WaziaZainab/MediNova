
import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  const features = [
    {
      number: "01",
      title: "Efficiency",
      description:
        "Book appointments with trusted doctors through a simple and streamlined process that saves your valuable time.",
      icon: "⚡",
    },
    {
      number: "02",
      title: "Convenience",
      description:
        "Explore medical specialities and connect with healthcare professionals from one convenient platform.",
      icon: "✦",
    },
    {
      number: "03",
      title: "Personalized Care",
      description:
        "Manage your appointments and profile with an experience designed around your healthcare journey.",
      icon: "♡",
    },
  ];

  return (
    <div className="overflow-hidden">

      {/* Hero Section */}
      <section className="text-center pt-12 pb-10">
        <span className="text-sm font-semibold tracking-[0.25em] text-[#6558F5]">
          ABOUT MEDINOVA
        </span>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#101A38] mt-4">
          Healthcare Made
          <span className="text-[#6558F5]"> Simpler.</span>
        </h1>

        <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto mt-5 leading-7 px-4">
          Connecting people with trusted healthcare professionals through a
          smarter, simpler and more convenient appointment experience.
        </p>
      </section>

      {/* About Content */}
      <section className="my-10 flex flex-col md:flex-row items-center gap-10 lg:gap-16">

        <div className="w-full md:w-1/2 relative group">
          <div className="absolute -inset-3 bg-gradient-to-br from-[#6558F5]/20 to-[#38D9C5]/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />

          <img
            className="relative w-full max-h-[430px] object-cover rounded-3xl shadow-xl transition-transform duration-500 group-hover:scale-[1.02]"
            src={assets.about_image}
            alt="About MediNova healthcare"
          />

          <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-lg">
            <p className="text-[#6558F5] font-bold text-lg">
              MediNova
            </p>
            <p className="text-gray-500 text-xs">
              Modern care. Connected to you.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:w-1/2 text-sm text-gray-600 leading-7">

          <div>
            <span className="text-[#6558F5] font-semibold text-xs tracking-widest">
              WHO WE ARE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101A38] mt-2">
              Your Healthcare,
              <span className="text-[#6558F5]"> Our Commitment.</span>
            </h2>
          </div>

          <p>
            Welcome to MediNova, your digital healthcare companion. We aim to
            make accessing healthcare simpler by helping users discover
            doctors, explore medical specialities and schedule appointments
            conveniently.
          </p>

          <p>
            We believe that managing your healthcare journey should be simple
            and accessible. Our platform brings essential appointment booking
            features together in one place, helping patients connect with
            healthcare professionals more easily.
          </p>

          <div className="bg-[#F4F5FF] border-l-4 border-[#6558F5] p-5 rounded-r-xl">
            <h3 className="text-lg font-bold text-[#101A38] mb-2">
              Our Vision
            </h3>
            <p>
              To create a more connected healthcare experience by simplifying
              the way patients discover and access medical services.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="my-20">

        <div className="mb-10">
          <span className="text-[#6558F5] text-xs font-semibold tracking-[0.2em]">
            THE MEDINOVA ADVANTAGE
          </span>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#101A38] mt-3">
            Why Choose <span className="text-[#6558F5]">Us?</span>
          </h2>

          <p className="text-gray-500 text-sm mt-3 max-w-xl">
            Designed to make your healthcare experience easier, more
            convenient and more connected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.number}
              className="group relative overflow-hidden border border-[#E8EAF7] rounded-2xl p-8 bg-white hover:bg-gradient-to-br hover:from-[#6558F5] hover:to-[#5145D9] hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#6558F5]/20 transition-all duration-500"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="w-14 h-14 rounded-2xl bg-[#F0EFFF] text-[#6558F5] text-2xl flex items-center justify-center group-hover:bg-white/20 group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </span>

                <span className="text-3xl font-bold text-[#E7E7F5] group-hover:text-white/30 transition-colors">
                  {feature.number}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#101A38] group-hover:text-white transition-colors">
                {feature.title}
              </h3>

              <p className="text-sm text-gray-500 leading-7 mt-4 group-hover:text-white/80 transition-colors">
                {feature.description}
              </p>

              <div className="w-10 h-1 rounded-full bg-[#38D9C5] mt-7 group-hover:w-20 transition-all duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Brand Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#101A38] px-7 py-12 sm:p-14 mb-16 text-center">

        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#6558F5]/30 rounded-full blur-[80px]" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#38D9C5]/20 rounded-full blur-[80px]" />

        <div className="relative z-10">
          <p className="text-[#38D9C5] text-xs font-semibold tracking-[0.25em]">
            MEDINOVA
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-4">
            Better Access to Care.
            <span className="block text-[#38D9C5] mt-2">
              A Better Healthcare Journey.
            </span>
          </h2>

          <p className="text-gray-300 text-sm mt-5 max-w-xl mx-auto leading-7">
            Take a step towards a simpler appointment experience with
            MediNova.
          </p>
        </div>
      </section>

    </div>
  );
};

export default About;

