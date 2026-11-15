
import React, { useContext, useEffect, useMemo, useState } from "react";
import { AdminContext } from "../../context/AdminContext";

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability } =
    useContext(AdminContext);

  const [search, setSearch] = useState("");

  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken]);

  const filteredDoctors = useMemo(() => {
    return (doctors || []).filter((doctor) => {
      const searchValue = search.toLowerCase().trim();

      return (
        doctor.name?.toLowerCase().includes(searchValue) ||
        doctor.speciality?.toLowerCase().includes(searchValue)
      );
    });
  }, [doctors, search]);

  const availableCount = (doctors || []).filter(
    (doctor) => doctor.available
  ).length;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F4F7FF] px-3 py-5 sm:px-5 sm:py-6 md:px-7 lg:px-9">
      <style>{`
        @keyframes doctorsEnter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes statusPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(56,217,197,.3);
          }
          50% {
            box-shadow: 0 0 0 5px rgba(56,217,197,0);
          }
        }

        .doctors-enter {
          animation: doctorsEnter .55s ease-out both;
        }

        .status-pulse {
          animation: statusPulse 2s infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .doctors-enter, .status-pulse {
            animation: none;
          }
        }
      `}</style>

      {/* Heading */}
      <div className="doctors-enter mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-600 sm:text-xs">
            Doctor Management
          </p>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101A38] sm:text-3xl">
            All Doctors
          </h1>

          <p className="mt-2 text-xs text-slate-500 sm:text-sm">
            Manage doctor profiles and control their availability.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          <div className="rounded-xl border border-violet-100 bg-white px-4 py-3 shadow-sm">
            <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
              Total Doctors
            </p>
            <p className="mt-1 text-xl font-extrabold text-[#101A38]">
              {(doctors || []).length}
            </p>
          </div>

          <div className="rounded-xl border border-teal-100 bg-white px-4 py-3 shadow-sm">
            <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
              Available
            </p>
            <p className="mt-1 text-xl font-extrabold text-teal-600">
              {availableCount}
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="doctors-enter mb-6 flex w-full flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div className="relative w-full sm:max-w-md">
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
            placeholder="Search by doctor name or speciality..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-xs text-[#101A38] outline-none transition-all placeholder:text-slate-400 focus:border-[#6558F5] focus:bg-white focus:ring-4 focus:ring-violet-100 sm:text-sm"
          />
        </div>

        <p className="text-xs font-medium text-slate-400 sm:text-sm">
          Showing{" "}
          <span className="font-bold text-[#6558F5]">
            {filteredDoctors.length}
          </span>{" "}
          of {(doctors || []).length} doctors
        </p>
      </div>

      {/* Doctor Cards */}
      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDoctors.map((item, index) => (
            <div
              key={item._id || index}
              style={{ animationDelay: `${Math.min(index * 60, 400)}ms` }}
              className="doctors-enter group min-w-0 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/60"
            >
              {/* Doctor Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-violet-50 to-indigo-50">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#101A38]/35 via-transparent to-transparent opacity-60" />

                <div
                  className={`absolute right-3 top-3 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold shadow-sm backdrop-blur-md ${
                    item.available
                      ? "border-teal-100 bg-white/95 text-teal-600"
                      : "border-rose-100 bg-white/95 text-rose-500"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.available ? "bg-teal-500" : "bg-rose-500"
                    } ${item.available ? "status-pulse" : ""}`}
                  />
                  {item.available ? "Available" : "Unavailable"}
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-4 sm:p-5">
                <h2
                  className="truncate text-base font-bold text-[#101A38] transition-colors group-hover:text-[#6558F5]"
                  title={item.name}
                >
                  {item.name}
                </h2>

                <p className="mt-1 min-h-5 text-xs font-medium text-slate-500">
                  {item.speciality}
                </p>

                <div className="my-4 h-px bg-slate-100" />

                {/* Availability Toggle */}
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#101A38]">
                      Availability
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {item.available
                        ? "Accepting appointments"
                        : "Not accepting bookings"}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(item.available)}
                    aria-label={`Toggle availability for ${item.name}`}
                    onClick={() => changeAvailability(item._id)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-violet-100 ${
                      item.available ? "bg-teal-400" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-300 ${
                        item.available ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="doctors-enter flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200 bg-white px-5 py-12 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-[#6558F5]">
            <svg
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              <path d="M19 8h3m-1.5-1.5v3" />
            </svg>
          </div>

          <h3 className="text-lg font-bold text-[#101A38]">
            No Doctors Found
          </h3>

          <p className="mt-2 max-w-sm text-xs leading-5 text-slate-400 sm:text-sm">
            {search
              ? "Try searching with a different doctor name or speciality."
              : "No doctor profiles are available right now."}
          </p>

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-5 rounded-xl bg-[#6558F5] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5143E8]"
            >
              Clear Search
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default DoctorsList;
