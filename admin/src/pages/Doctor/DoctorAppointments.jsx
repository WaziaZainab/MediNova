
import React, { useContext, useEffect, useMemo, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const DoctorAppointments = () => {
  const {
    dToken,
    appointments,
    getAppointments,
    completeAppointment,
    cancelAppointment,
  } = useContext(DoctorContext);

  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken]);

  // Do not mutate the original context array using reverse()
  const sortedAppointments = useMemo(() => {
    return [...(appointments || [])].reverse();
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    return sortedAppointments.filter((item) => {
      const patientName = item.userData?.name?.toLowerCase() || "";
      const matchesSearch = patientName.includes(search.toLowerCase().trim());

      const status = item.cancelled
        ? "Cancelled"
        : item.isCompleted
        ? "Completed"
        : "Pending";

      const matchesFilter = filter === "All" || status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [sortedAppointments, search, filter]);

  const totalAppointments = (appointments || []).length;
  const completedAppointments = (appointments || []).filter(
    (item) => item.isCompleted
  ).length;
  const cancelledAppointments = (appointments || []).filter(
    (item) => item.cancelled
  ).length;
  const pendingAppointments = (appointments || []).filter(
    (item) => !item.cancelled && !item.isCompleted
  ).length;

  const stats = [
    {
      label: "Total Appointments",
      value: totalAppointments,
      icon: "▤",
      color: "bg-violet-50 text-violet-600",
    },
    {
      label: "Pending",
      value: pendingAppointments,
      icon: "◷",
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed",
      value: completedAppointments,
      icon: "✓",
      color: "bg-teal-50 text-teal-600",
    },
    {
      label: "Cancelled",
      value: cancelledAppointments,
      icon: "×",
      color: "bg-rose-50 text-rose-500",
    },
  ];

  const getStatus = (item) => {
    if (item.cancelled) return "Cancelled";
    if (item.isCompleted) return "Completed";
    return "Pending";
  };

  const getStatusClass = (status) => {
    if (status === "Completed") {
      return "bg-teal-50 text-teal-700 border-teal-100";
    }

    if (status === "Cancelled") {
      return "bg-rose-50 text-rose-600 border-rose-100";
    }

    return "bg-amber-50 text-amber-700 border-amber-100";
  };

  const handleCancel = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (confirmed) {
      cancelAppointment(id);
    }
  };

  const handleComplete = (id) => {
    const confirmed = window.confirm(
      "Mark this appointment as completed?"
    );

    if (confirmed) {
      completeAppointment(id);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F4F7FF] px-3 py-5 sm:px-5 sm:py-6 md:px-7 lg:px-9">
      <style>{`
        @keyframes appointmentEnter {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .appointment-enter {
          animation: appointmentEnter .5s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .appointment-enter {
            animation: none;
          }
        }
      `}</style>

      {/* Heading */}
      <div className="appointment-enter mb-6 sm:mb-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-600 sm:text-xs">
          Doctor Workspace
        </p>

        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101A38] sm:text-3xl">
          All Appointments
        </h1>

        <p className="mt-2 text-xs text-slate-500 sm:text-sm">
          Manage your patient appointments and track their status.
        </p>
      </div>

      {/* Statistics */}
      <div className="appointment-enter mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xl font-bold sm:h-11 sm:w-11 ${stat.color}`}>
                {stat.icon}
              </div>

              <p className="text-2xl font-extrabold text-[#101A38] sm:text-3xl">
                {stat.value}
              </p>
            </div>

            <p className="mt-3 text-[10px] font-semibold text-slate-500 sm:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="appointment-enter mb-5 flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm sm:p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <svg
            className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patient by name..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-xs outline-none transition focus:border-[#6558F5] focus:bg-white focus:ring-4 focus:ring-violet-100 sm:text-sm"
          />
        </div>

        <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
          {["All", "Pending", "Completed", "Cancelled"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-xl px-3 py-2 text-[11px] font-semibold transition-all duration-200 sm:px-4 sm:text-xs ${
                filter === item
                  ? "bg-[#6558F5] text-white shadow-md shadow-violet-200"
                  : "border border-slate-200 bg-white text-slate-500 hover:border-violet-200 hover:text-[#6558F5]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold text-[#101A38] sm:text-base">
          Appointment Records
        </h2>

        <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
          {filteredAppointments.length} records found
        </p>
      </div>

      {/* Desktop Table */}
      {filteredAppointments.length > 0 ? (
        <>
          <div className="appointment-enter hidden overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm lg:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-violet-50/60 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4">#</th>
                    <th className="px-5 py-4">Patient</th>
                    <th className="px-5 py-4">Age</th>
                    <th className="px-5 py-4">Payment</th>
                    <th className="px-5 py-4">Date & Time</th>
                    <th className="px-5 py-4">Fees</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAppointments.map((item, index) => {
                    const status = getStatus(item);

                    return (
                      <tr
                        key={item._id || index}
                        className="border-b border-slate-50 text-xs text-slate-600 transition-colors hover:bg-violet-50/30"
                      >
                        <td className="px-5 py-4 font-semibold text-slate-400">
                          {index + 1}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex min-w-0 items-center gap-3">
                            <img
                              src={item.userData?.image}
                              alt={item.userData?.name || "Patient"}
                              className="h-10 w-10 shrink-0 rounded-xl border border-slate-100 bg-slate-50 object-cover"
                            />

                            <span className="max-w-[160px] truncate font-bold text-[#101A38]">
                              {item.userData?.name || "Unknown Patient"}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          {item.userData?.dob
                            ? calculateAge(item.userData.dob)
                            : "—"}
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
                            {item.payment ? "Online" : "Cash"}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#101A38]">
                            {slotDateFormat(item.slotDate)}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {item.slotTime}
                          </p>
                        </td>

                        <td className="px-5 py-4 font-bold text-[#101A38]">
                          {currency}
                          {item.amount}
                        </td>

                        <td className="px-5 py-4">
                          <span className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold ${getStatusClass(status)}`}>
                            {status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {status === "Pending" ? (
                            <div className="flex items-center justify-center gap-2">
                              <button
                                type="button"
                                title="Cancel Appointment"
                                onClick={() => handleCancel(item._id)}
                                className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 transition hover:bg-rose-100"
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
                                className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 transition hover:bg-teal-100"
                              >
                                <img
                                  src={assets.tick_icon}
                                  alt="Complete"
                                  className="h-5 w-5 object-contain"
                                />
                              </button>
                            </div>
                          ) : (
                            <p className="text-center text-[10px] font-medium text-slate-400">
                              No actions
                            </p>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile and Tablet Cards */}
          <div className="appointment-enter grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
            {filteredAppointments.map((item, index) => {
              const status = getStatus(item);

              return (
                <div
                  key={item._id || index}
                  className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5"
                >
                  {/* Patient */}
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={item.userData?.image}
                      alt={item.userData?.name || "Patient"}
                      className="h-12 w-12 shrink-0 rounded-xl border border-slate-100 bg-slate-50 object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-[#101A38]">
                        {item.userData?.name || "Unknown Patient"}
                      </h3>

                      <p className="mt-1 text-[11px] text-slate-400">
                        Patient #{index + 1}
                      </p>
                    </div>

                    <span className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-semibold ${getStatusClass(status)}`}>
                      {status}
                    </span>
                  </div>

                  <div className="my-4 h-px bg-slate-100" />

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-medium text-slate-400">
                        Appointment Date
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#101A38]">
                        {slotDateFormat(item.slotDate)}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-medium text-slate-400">
                        Appointment Time
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#101A38]">
                        {item.slotTime}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-medium text-slate-400">
                        Patient Age
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#101A38]">
                        {item.userData?.dob
                          ? calculateAge(item.userData.dob)
                          : "—"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-medium text-slate-400">
                        Consultation Fees
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#6558F5]">
                        {currency}
                        {item.amount}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <span className="rounded-full bg-slate-50 px-3 py-1.5 text-[10px] font-semibold text-slate-500">
                      {item.payment ? "Online Payment" : "Cash Payment"}
                    </span>

                    {status === "Pending" ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleCancel(item._id)}
                          className="rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-[10px] font-semibold text-rose-600 transition hover:bg-rose-100"
                        >
                          Cancel
                        </button>

                        <button
                          type="button"
                          onClick={() => handleComplete(item._id)}
                          className="rounded-lg bg-teal-500 px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-teal-600"
                        >
                          Complete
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
        </>
      ) : (
        /* Empty State */
        <div className="appointment-enter flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200 bg-white px-5 py-12 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-3xl text-[#6558F5]">
            ▤
          </div>

          <h3 className="text-lg font-bold text-[#101A38]">
            No Appointments Found
          </h3>

          <p className="mt-2 max-w-sm text-xs leading-5 text-slate-400 sm:text-sm">
            {search || filter !== "All"
              ? "Try changing your search or filter to see more appointments."
              : "You don't have any appointments at the moment."}
          </p>

          {(search || filter !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFilter("All");
              }}
              className="mt-5 rounded-xl bg-[#6558F5] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5143E8]"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default DoctorAppointments;
