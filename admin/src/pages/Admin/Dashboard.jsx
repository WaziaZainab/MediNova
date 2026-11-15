
import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData } =
    useContext(AdminContext);

  const { slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getDashData();
    }
  }, [aToken]);

  const stats = [
    {
      title: "Total Doctors",
      value: dashData?.doctors ?? 0,
      icon: assets.doctor_icon,
      color: "from-violet-500 to-indigo-500",
      bg: "bg-violet-50",
      text: "text-violet-600",
    },
    {
      title: "Appointments",
      value: dashData?.appointments ?? 0,
      icon: assets.appointments_icon,
      color: "from-cyan-500 to-blue-500",
      bg: "bg-cyan-50",
      text: "text-cyan-600",
    },
    {
      title: "Total Patients",
      value: dashData?.patients ?? 0,
      icon: assets.patients_icon,
      color: "from-emerald-500 to-teal-500",
      bg: "bg-emerald-50",
      text: "text-emerald-600",
    },
  ];

  if (!dashData) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F7FF] px-4 py-6 sm:px-7 lg:px-9">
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

        @keyframes dashboardGlow {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.65; transform: scale(1.12); }
        }

        .dashboard-enter {
          animation: dashboardEnter 0.65s ease-out both;
        }

        .dashboard-delay-1 { animation-delay: 0.1s; }
        .dashboard-delay-2 { animation-delay: 0.2s; }
        .dashboard-delay-3 { animation-delay: 0.3s; }

        .dashboard-glow {
          animation: dashboardGlow 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .dashboard-enter, .dashboard-glow {
            animation: none;
          }
        }
      `}</style>

      {/* Welcome Header */}
      <div className="dashboard-enter relative mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#101A38] via-[#20245A] to-[#6558F5] px-6 py-8 text-white shadow-xl shadow-indigo-950/10 sm:px-9 sm:py-10">
        <div className="dashboard-glow absolute -right-12 -top-24 h-64 w-64 rounded-full bg-violet-300/30 blur-3xl" />
        <div className="absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium tracking-wide text-violet-100 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#38D9C5]" />
            MEDINOVA ADMIN PANEL
          </span>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Welcome to your Dashboard
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
            Manage doctors, monitor appointments and keep your healthcare
            platform running smoothly.
          </p>
        </div>

        <div className="absolute bottom-5 right-7 hidden text-7xl font-bold text-white/[0.06] sm:block">
          M
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-9">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
            Overview
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#101A38] sm:text-2xl">
            Platform Statistics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with MediNova today.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className={`dashboard-enter dashboard-delay-${index + 1} group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/10 sm:p-6`}
            >
              <div
                className={`absolute right-0 top-0 h-28 w-28 rounded-full ${stat.bg} -translate-y-1/2 translate-x-1/2 opacity-70 transition-transform duration-500 group-hover:scale-150`}
              />

              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#101A38]">
                    {stat.value}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-slate-400">
                    Total registered {stat.title.toLowerCase()}
                  </p>
                </div>

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${stat.bg} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                >
                  <img
                    src={stat.icon}
                    alt={stat.title}
                    className="h-9 w-9 object-contain"
                  />
                </div>
              </div>

              <div
                className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${stat.color} opacity-80`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Latest Bookings */}
      <div className="dashboard-enter dashboard-delay-2 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50">
              <img
                src={assets.list_icon}
                alt=""
                className="h-5 w-5 object-contain"
              />
            </div>

            <div>
              <h2 className="font-bold text-[#101A38]">
                Latest Bookings
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Recent patient appointments
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-600">
            {dashData.latestAppointments?.length ?? 0} Recent Records
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {dashData.latestAppointments?.length > 0 ? (
            dashData.latestAppointments.map((item, index) => (
              <div
                key={item._id || index}
                className="group flex flex-col gap-4 px-5 py-4 transition-colors duration-200 hover:bg-[#F8F9FF] sm:flex-row sm:items-center sm:px-7"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-violet-100 bg-violet-50">
                    <img
                      className="h-full w-full object-cover"
                      src={item.docData.image}
                      alt={item.docData.name}
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#101A38]">
                      {item.docData.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Appointment Date: {slotDateFormat(item.slotDate)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  {item.cancelled ? (
                    <span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-500">
                      Cancelled
                    </span>
                  ) : item.isCompleted ? (
                    <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
                      Completed
                    </span>
                  ) : (
                    <>
                      <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-600">
                        Pending
                      </span>

                      <button
                        onClick={() => cancelAppointment(item._id)}
                        title="Cancel appointment"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 transition-all duration-200 hover:scale-110 hover:bg-red-100"
                      >
                        <img
                          src={assets.cancel_icon}
                          alt="Cancel"
                          className="h-5 w-5 object-contain"
                        />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50">
                <img
                  src={assets.list_icon}
                  alt=""
                  className="h-7 w-7 opacity-50"
                />
              </div>
              <h3 className="mt-4 font-semibold text-[#101A38]">
                No bookings yet
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                New appointments will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

