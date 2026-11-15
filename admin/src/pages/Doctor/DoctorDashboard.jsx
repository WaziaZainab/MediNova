
import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const DoctorDashboard = () => {
  const {
    dToken,
    dashData,
    getDashData,
    completeAppointment,
    cancelAppointment,
  } = useContext(DoctorContext);

  const { currency, slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken]);

  const stats = [
    {
      title: "Total Earnings",
      value: `${currency} ${dashData?.earnings ?? 0}`,
      description: "Your total revenue",
      icon: assets.earning_icon,
      iconBg: "bg-violet-50",
      accent: "text-violet-600",
    },
    {
      title: "Appointments",
      value: dashData?.appointments ?? 0,
      description: "Total appointments",
      icon: assets.appointments_icon,
      iconBg: "bg-cyan-50",
      accent: "text-cyan-600",
    },
    {
      title: "Total Patients",
      value: dashData?.patients ?? 0,
      description: "Patients attended",
      icon: assets.patients_icon,
      iconBg: "bg-teal-50",
      accent: "text-teal-600",
    },
  ];

  const latestAppointments = dashData?.latestAppointments || [];

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      cancelAppointment(id);
    }
  };

  const handleComplete = (id) => {
    if (window.confirm("Mark this appointment as completed?")) {
      completeAppointment(id);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F4F7FF] px-3 py-5 sm:px-5 sm:py-6 md:px-7 lg:px-9">
      <style>{`
        @keyframes dashboardEnter {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes dashboardFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .dashboard-enter {
          animation: dashboardEnter .55s ease-out both;
        }

        .dashboard-float {
          animation: dashboardFloat 4s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .dashboard-enter, .dashboard-float {
            animation: none;
          }
        }
      `}</style>

      {/* Welcome Banner */}
      <div className="dashboard-enter relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#101A38] via-[#29245F] to-[#6558F5] p-5 text-white shadow-lg shadow-violet-200/50 sm:mb-7 sm:rounded-[24px] sm:p-7 md:p-9">
        <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full bg-violet-300/20 blur-3xl" />
        <div className="absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-cyan-300/10 blur-3xl" />

        <div className="relative flex items-center justify-between gap-3">
          <div className="min-w-0 max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-100 sm:text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38D9C5]" />
              Doctor Workspace
            </span>

            <h1 className="mt-4 text-xl font-extrabold leading-tight sm:text-2xl md:text-3xl">
              Welcome Back, Doctor!
            </h1>

            <p className="mt-2 max-w-md text-xs leading-5 text-indigo-100 sm:text-sm sm:leading-6">
              Here's an overview of your appointments, patients and earnings.
              Keep providing excellent care with MediNova.
            </p>
          </div>

          <div className="dashboard-float hidden shrink-0 items-center justify-center sm:flex">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-4xl shadow-xl backdrop-blur-md md:h-24 md:w-24 md:text-5xl">
              ⚕
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            style={{ animationDelay: `${index * 100}ms` }}
            className="dashboard-enter group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/60 sm:p-5"
          >
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${stat.iconBg} transition-transform duration-300 group-hover:scale-110`}
            >
              <img
                src={stat.icon}
                alt=""
                className="h-8 w-8 object-contain"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-xl font-extrabold text-[#101A38] sm:text-2xl">
                {stat.value}
              </p>

              <p className="mt-0.5 text-xs font-bold text-slate-600 sm:text-sm">
                {stat.title}
              </p>

              <p className={`mt-1 text-[10px] font-medium ${stat.accent}`}>
                {stat.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Latest Appointments */}
      <section className="dashboard-enter overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm sm:rounded-[22px]">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50">
              <img
                src={assets.list_icon}
                alt=""
                className="h-5 w-5 object-contain"
              />
            </div>

            <div>
              <h2 className="text-sm font-bold text-[#101A38] sm:text-base">
                Latest Bookings
              </h2>
              <p className="mt-0.5 text-[10px] text-slate-400 sm:text-xs">
                Your recent patient appointments
              </p>
            </div>
          </div>

          <span className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-[10px] font-semibold text-violet-600">
            {latestAppointments.length} Recent
          </span>
        </div>

        {/* Appointment List */}
        {latestAppointments.length > 0 ? (
          <div className="divide-y divide-slate-50">
            {latestAppointments.map((item, index) => {
              const status = item.cancelled
                ? "Cancelled"
                : item.isCompleted
                ? "Completed"
                : "Pending";

              return (
                <div
                  key={item._id || index}
                  className="flex flex-col gap-4 px-4 py-4 transition-colors duration-200 hover:bg-violet-50/30 sm:flex-row sm:items-center sm:px-6"
                >
                  {/* Patient Details */}
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <img
                      src={item.userData?.image}
                      alt={item.userData?.name || "Patient"}
                      className="h-12 w-12 shrink-0 rounded-xl border border-slate-100 bg-slate-50 object-cover sm:h-14 sm:w-14"
                    />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#101A38] sm:text-base">
                        {item.userData?.name || "Unknown Patient"}
                      </p>

                      <p className="mt-1 text-[10px] font-medium text-slate-400 sm:text-xs">
                        Appointment #{index + 1}
                      </p>

                      <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                        {slotDateFormat(item.slotDate)} · {item.slotTime}
                      </p>
                    </div>
                  </div>

                  {/* Status and Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:justify-end sm:border-0 sm:pt-0">
                    <span
                      className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold ${
                        status === "Completed"
                          ? "border-teal-100 bg-teal-50 text-teal-700"
                          : status === "Cancelled"
                          ? "border-rose-100 bg-rose-50 text-rose-600"
                          : "border-amber-100 bg-amber-50 text-amber-700"
                      }`}
                    >
                      {status}
                    </span>

                    {status === "Pending" ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          title="Cancel Appointment"
                          onClick={() => handleCancel(item._id)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 transition-all hover:bg-rose-100 hover:scale-105"
                        >
                          <img
                            src={assets.cancel_icon}
                            alt="Cancel"
                            className="h-5 w-5 object-contain"
                          />
                        </button>

                        <button
                          type="button"
                          title="Complete Appointment"
                          onClick={() => handleComplete(item._id)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 transition-all hover:bg-teal-100 hover:scale-105"
                        >
                          <img
                            src={assets.tick_icon}
                            alt="Complete"
                            className="h-5 w-5 object-contain"
                          />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] font-medium text-slate-400">
                        No actions available
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-[220px] flex-col items-center justify-center px-5 py-10 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-2xl text-violet-600">
              ▤
            </div>

            <h3 className="text-base font-bold text-[#101A38]">
              No Recent Bookings
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-5 text-slate-400">
              Your latest patient appointments will appear here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default DoctorDashboard;

