
import React, { useContext, useEffect, useMemo, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const AllAppointments = () => {
  const {
    aToken,
    appointments = [],
    getAllAppointments,
    cancelAppointment,
  } = useContext(AdminContext);

  const { calculateAge, slotDateFormat, currency } =
    useContext(AppContext);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken]);

  const filteredAppointments = useMemo(() => {
    return [...appointments]
      .reverse()
      .filter((item) => {
        const patientName = item.userData?.name?.toLowerCase() || "";
        const doctorName = item.docData?.name?.toLowerCase() || "";
        const searchValue = search.toLowerCase();

        const matchesSearch =
          patientName.includes(searchValue) ||
          doctorName.includes(searchValue);

        let status = "Pending";

        if (item.cancelled) status = "Cancelled";
        else if (item.isCompleted) status = "Completed";

        const matchesStatus =
          statusFilter === "All" || status === statusFilter;

        return matchesSearch && matchesStatus;
      });
  }, [appointments, search, statusFilter]);

  const totalAppointments = appointments.length;
  const cancelledAppointments = appointments.filter(
    (item) => item.cancelled
  ).length;
  const completedAppointments = appointments.filter(
    (item) => item.isCompleted && !item.cancelled
  ).length;
  const pendingAppointments =
    totalAppointments - cancelledAppointments - completedAppointments;

  const getStatus = (item) => {
    if (item.cancelled) return "Cancelled";
    if (item.isCompleted) return "Completed";
    return "Pending";
  };

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      cancelAppointment(id);
    }
  };

  const stats = [
    {
      title: "Total Appointments",
      value: totalAppointments,
      icon: "📅",
      color: "from-violet-500 to-indigo-600",
    },
    {
      title: "Pending",
      value: pendingAppointments,
      icon: "⏳",
      color: "from-amber-400 to-orange-500",
    },
    {
      title: "Completed",
      value: completedAppointments,
      icon: "✓",
      color: "from-emerald-400 to-teal-500",
    },
    {
      title: "Cancelled",
      value: cancelledAppointments,
      icon: "✕",
      color: "from-rose-400 to-red-500",
    },
  ];

  const statusStyle = (status) => {
    if (status === "Completed") {
      return "bg-emerald-50 text-emerald-700 border-emerald-100";
    }
    if (status === "Cancelled") {
      return "bg-rose-50 text-rose-600 border-rose-100";
    }
    return "bg-amber-50 text-amber-700 border-amber-100";
  };

  return (
    <div className="w-full min-h-screen bg-[#F4F7FF] p-3 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#101A38] via-[#25265C] to-[#6558F5] p-5 sm:p-7 text-white shadow-lg">
          <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute bottom-0 right-1/3 h-32 w-32 rounded-full bg-[#38D9C5]/20 blur-3xl" />

          <div className="relative z-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#38D9C5]">
              MediNova Administration
            </p>
            <h1 className="text-2xl font-bold sm:text-3xl">
              All Appointments
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
              Manage, monitor and track all patient appointments in one place.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className="group rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5"
              style={{ animation: `appointmentFade 0.5s ease ${index * 0.1}s both` }}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-slate-500 sm:text-sm">
                    {stat.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[#101A38] sm:text-3xl">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-lg text-white shadow-md sm:h-12 sm:w-12`}
                >
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Appointments Section */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

          {/* Section Heading */}
          <div className="border-b border-slate-100 p-4 sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#101A38] sm:text-xl">
                  Appointment Records
                </h2>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  Showing {filteredAppointments.length} of {totalAppointments} appointments
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                {/* Search */}
                <div className="relative w-full sm:w-64">
                  <svg
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="11" cy="11" r="7" strokeWidth="2" />
                    <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
                  </svg>

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search patient or doctor..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#6558F5] focus:bg-white focus:ring-2 focus:ring-[#6558F5]/10"
                  />
                </div>

                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-600 outline-none transition focus:border-[#6558F5] sm:w-40"
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-[#F8F9FF] text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">#</th>
                  <th className="px-5 py-4 font-semibold">Patient</th>
                  <th className="px-5 py-4 font-semibold">Age</th>
                  <th className="px-5 py-4 font-semibold">Date & Time</th>
                  <th className="px-5 py-4 font-semibold">Doctor</th>
                  <th className="px-5 py-4 font-semibold">Fees</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredAppointments.map((item, index) => {
                  const status = getStatus(item);

                  return (
                    <tr
                      key={item._id}
                      className="transition hover:bg-[#F8F9FF]"
                    >
                      <td className="px-5 py-4 text-slate-400">
                        {index + 1}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.userData?.image}
                            alt=""
                            className="h-10 w-10 rounded-full border border-slate-100 bg-slate-100 object-cover"
                          />
                          <span className="font-semibold text-[#101A38]">
                            {item.userData?.name || "Unknown Patient"}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {item.userData?.dob
                          ? calculateAge(item.userData.dob)
                          : "—"}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-700">
                          {slotDateFormat(item.slotDate)}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {item.slotTime}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.docData?.image}
                            alt=""
                            className="h-10 w-10 rounded-full bg-slate-100 object-cover"
                          />
                          <span className="font-medium text-slate-700">
                            {item.docData?.name || "Unknown Doctor"}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 font-semibold text-[#101A38]">
                        {currency}{item.amount}
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyle(status)}`}>
                          {status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        {status === "Pending" ? (
                          <button
                            onClick={() => handleCancel(item._id)}
                            title="Cancel appointment"
                            className="rounded-lg p-2 transition hover:bg-rose-50"
                          >
                            <img
                              src={assets.cancel_icon}
                              alt="Cancel"
                              className="mx-auto w-6"
                            />
                          </button>
                        ) : (
                          <span className="text-xs text-slate-300">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile and Tablet Cards */}
          <div className="grid grid-cols-1 gap-3 bg-[#F8F9FF] p-3 sm:grid-cols-2 lg:hidden">
            {filteredAppointments.map((item, index) => {
              const status = getStatus(item);

              return (
                <div
                  key={item._id}
                  className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">
                      APPOINTMENT #{index + 1}
                    </span>
                    <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusStyle(status)}`}>
                      {status}
                    </span>
                  </div>

                  {/* Patient */}
                  <div className="flex items-center gap-3">
                    <img
                      src={item.userData?.image}
                      alt=""
                      className="h-11 w-11 rounded-full bg-slate-100 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Patient
                      </p>
                      <p className="truncate text-sm font-bold text-[#101A38]">
                        {item.userData?.name || "Unknown Patient"}
                      </p>
                      <p className="text-xs text-slate-400">
                        Age: {item.userData?.dob
                          ? calculateAge(item.userData.dob)
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="my-4 border-t border-dashed border-slate-200" />

                  {/* Doctor */}
                  <div className="flex items-center gap-3">
                    <img
                      src={item.docData?.image}
                      alt=""
                      className="h-11 w-11 rounded-full bg-slate-100 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Doctor
                      </p>
                      <p className="truncate text-sm font-semibold text-slate-700">
                        {item.docData?.name || "Unknown Doctor"}
                      </p>
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#F4F7FF] p-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase text-slate-400">
                        Date
                      </p>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {slotDateFormat(item.slotDate)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase text-slate-400">
                        Time
                      </p>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {item.slotTime}
                      </p>
                    </div>
                    <div className="col-span-2 border-t border-slate-200 pt-2">
                      <p className="text-[10px] font-semibold uppercase text-slate-400">
                        Appointment Fee
                      </p>
                      <p className="mt-1 text-base font-bold text-[#6558F5]">
                        {currency}{item.amount}
                      </p>
                    </div>
                  </div>

                  {status === "Pending" && (
                    <button
                      onClick={() => handleCancel(item._id)}
                      className="mt-3 w-full rounded-xl border border-rose-100 bg-rose-50 py-2.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                    >
                      Cancel Appointment
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredAppointments.length === 0 && (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0EEFF] text-3xl">
                📋
              </div>
              <h3 className="text-lg font-bold text-[#101A38]">
                No appointments found
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or status filter.
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes appointmentFade {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AllAppointments;

