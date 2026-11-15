
import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const MyAppointments = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const months = [
    "",
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const slotDateFormat = (slotDate) => {
    if (!slotDate) return "Date unavailable";

    const dateArray = slotDate.split("_");

    return `${dateArray[0]} ${months[Number(dateArray[1])]} ${dateArray[2]}`;
  };

  const getUserAppointments = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(
        backendUrl + "/api/user/appointments",
        { headers: { token } }
      );

      if (data.success) {
        setAppointments([...data.appointments].reverse());
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || error.message || "Unable to load appointments"
      );
    } finally {
      setLoading(false);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    if (cancellingId) return;

    try {
      setCancellingId(appointmentId);

      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        { appointmentId },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        await getUserAppointments();
        await getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || error.message || "Cancellation failed"
      );
    } finally {
      setCancellingId(null);
    }
  };

  useEffect(() => {
    if (token) {
      getUserAppointments();
    } else {
      setAppointments([]);
      setLoading(false);
    }
  }, [token]);

  const activeCount = appointments.filter(
    (item) => !item.cancelled && !item.isCompleted
  ).length;

  const completedCount = appointments.filter(
    (item) => item.isCompleted
  ).length;

  const cancelledCount = appointments.filter(
    (item) => item.cancelled
  ).length;

  return (
    <div className="py-10 min-h-[60vh]">

      {/* Page Heading */}
      <div className="mb-9">
        <p className="text-xs font-semibold tracking-[3px] uppercase text-[#6558F5] mb-3">
          MediNova / Patient Dashboard
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#101A38]">
          My <span className="text-[#6558F5]">Appointments</span>
        </h1>

        <p className="text-sm text-gray-500 mt-3">
          Manage your bookings and keep track of your healthcare visits.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-9">

        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#6558F5] to-[#8176FF] text-white shadow-lg shadow-[#6558F5]/15">
          <p className="text-sm text-white/80">Upcoming Appointments</p>
          <p className="text-3xl font-bold mt-2">{activeCount}</p>
          <p className="text-xs text-white/70 mt-2">Your scheduled visits</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#F0FCFA] border border-[#38D9C5]/20">
          <p className="text-sm text-gray-500">Completed</p>
          <p className="text-3xl font-bold text-[#159F91] mt-2">
            {completedCount}
          </p>
          <p className="text-xs text-gray-400 mt-2">Successfully completed</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#FFF5F5] border border-red-100">
          <p className="text-sm text-gray-500">Cancelled</p>
          <p className="text-3xl font-bold text-red-500 mt-2">
            {cancelledCount}
          </p>
          <p className="text-xs text-gray-400 mt-2">Cancelled bookings</p>
        </div>

      </div>

      {/* Appointment List */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-[#101A38]">
            Booking History
          </h2>

          <span className="text-xs font-medium px-3 py-2 rounded-full bg-[#6558F5]/10 text-[#6558F5]">
            {appointments.length} Total
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center">
            <div className="w-10 h-10 border-4 border-[#6558F5]/20 border-t-[#6558F5] rounded-full animate-spin mx-auto" />
            <p className="text-sm text-gray-500 mt-4">
              Loading your appointments...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && appointments.length === 0 && (
          <div className="py-16 px-5 text-center bg-[#F7F8FF] rounded-3xl border border-dashed border-[#6558F5]/20">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#6558F5]/10 flex items-center justify-center text-3xl mb-5">
              📅
            </div>

            <h3 className="text-xl font-bold text-[#101A38]">
              No Appointments Yet
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Your booked appointments will appear here.
            </p>

            <button
              onClick={() => {
                window.location.href = "/doctors";
              }}
              className="mt-6 px-7 py-3 rounded-full bg-[#6558F5] text-white text-sm font-semibold hover:bg-[#5144DF] transition-all"
            >
              Explore Doctors →
            </button>
          </div>
        )}

        {/* Appointment Cards */}
        {!loading && (
          <div className="flex flex-col gap-5">
            {appointments.map((item, index) => {
              const isCancelled = item.cancelled;
              const isCompleted = item.isCompleted;

              return (
                <div
                  key={item._id || index}
                  className="appointment-card group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-[0_6px_25px_rgba(16,26,56,0.05)] hover:shadow-[0_12px_35px_rgba(101,88,245,0.12)] transition-all duration-300"
                  style={{ animationDelay: `${index * 80}ms` }}
                >

                  <div className="flex flex-col md:flex-row">

                    {/* Doctor Image */}
                    <div className="relative md:w-52 shrink-0 bg-[#F0F2FF] overflow-hidden">
                      <img
                        className="w-full h-56 md:h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        src={item.docData?.image}
                        alt={item.docData?.name || "Doctor"}
                      />
                    </div>

                    {/* Appointment Information */}
                    <div className="flex-1 p-5 md:p-7">

                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-bold text-[#101A38]">
                            {item.docData?.name || "Doctor"}
                          </h3>

                          <p className="text-sm text-[#6558F5] font-medium mt-1">
                            {item.docData?.speciality || "Specialist"}
                          </p>
                        </div>

                        {/* Status Badge */}
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                            isCancelled
                              ? "bg-red-50 text-red-500"
                              : isCompleted
                              ? "bg-[#38D9C5]/15 text-[#159F91]"
                              : "bg-[#6558F5]/10 text-[#6558F5]"
                          }`}
                        >
                          {isCancelled
                            ? "Cancelled"
                            : isCompleted
                            ? "Completed"
                            : "Upcoming"}
                        </span>
                      </div>

                      {/* Address */}
                      <div className="mt-5">
                        <p className="text-xs uppercase tracking-wider font-semibold text-gray-400 mb-2">
                          Clinic Address
                        </p>

                        <p className="text-sm text-gray-600">
                          {item.docData?.address?.line1 || "Address unavailable"}
                        </p>

                        {item.docData?.address?.line2 && (
                          <p className="text-sm text-gray-500 mt-1">
                            {item.docData.address.line2}
                          </p>
                        )}
                      </div>

                      {/* Date and Time */}
                      <div className="flex flex-wrap gap-3 mt-5">

                        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F5F6FF]">
                          <span className="text-lg">📅</span>
                          <div>
                            <p className="text-[10px] uppercase text-gray-400 font-semibold">
                              Date
                            </p>
                            <p className="text-sm font-semibold text-[#101A38]">
                              {slotDateFormat(item.slotDate)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F0FCFA]">
                          <span className="text-lg">🕒</span>
                          <div>
                            <p className="text-[10px] uppercase text-gray-400 font-semibold">
                              Time
                            </p>
                            <p className="text-sm font-semibold text-[#101A38]">
                              {item.slotTime}
                            </p>
                          </div>
                        </div>

                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-gray-100">

                        {!isCancelled && !isCompleted && (
                          <>
                            <button
                              disabled
                              title="Online payment is not configured yet"
                              className="flex-1 sm:flex-none px-6 py-3 rounded-xl border border-gray-200 text-gray-400 text-sm font-medium cursor-not-allowed"
                            >
                              Pay Online · Coming Soon
                            </button>

                            <button
                              onClick={() => cancelAppointment(item._id)}
                              disabled={cancellingId === item._id}
                              className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-red-50 text-red-500 border border-red-100 text-sm font-semibold hover:bg-red-500 hover:text-white transition-all duration-300 disabled:opacity-50"
                            >
                              {cancellingId === item._id
                                ? "Cancelling..."
                                : "Cancel Appointment"}
                            </button>
                          </>
                        )}

                        {isCancelled && (
                          <div className="w-full text-sm text-red-500 font-medium">
                            This appointment has been cancelled.
                          </div>
                        )}

                        {isCompleted && (
                          <div className="w-full text-sm text-[#159F91] font-medium">
                            Your appointment has been completed successfully.
                          </div>
                        )}

                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        .appointment-card {
          animation: appointmentAppear 0.5s ease both;
        }

        @keyframes appointmentAppear {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .appointment-card {
            animation: none;
            transition: none;
          }
        }
      `}</style>

    </div>
  );
};

export default MyAppointments;

