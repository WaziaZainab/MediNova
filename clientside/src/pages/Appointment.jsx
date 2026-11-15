
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";

const Appointment = () => {
  const { docId } = useParams();

  const {
    doctors,
    currencySymbol,
    backendUrl,
    token,
    getDoctorsData,
  } = useContext(AppContext);

  const navigate = useNavigate();

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const [booking, setBooking] = useState(false);

  // Fetch selected doctor
  useEffect(() => {
    const doctor = doctors.find((doc) => doc._id === docId);
    setDocInfo(doctor || null);
  }, [doctors, docId]);

  // Generate available appointment slots
  useEffect(() => {
    if (!docInfo) return;

    const getAvailableSlots = () => {
      const today = new Date();
      const allSlots = [];
      const bookedSlots = docInfo.slots_booked || {};

      for (let i = 0; i < 7; i++) {
        const currentDate = new Date(today);
        currentDate.setDate(today.getDate() + i);

        const endTime = new Date(currentDate);
        endTime.setHours(21, 0, 0, 0);

        currentDate.setHours(10, 0, 0, 0);

        // For today, start from the next available half-hour
        if (i === 0) {
          const now = new Date();
          const minutes = now.getMinutes();

          currentDate.setHours(now.getHours());
          currentDate.setMinutes(minutes < 30 ? 30 : 60, 0, 0);

          if (currentDate.getHours() < 10) {
            currentDate.setHours(10, 0, 0, 0);
          }
        }

        const timeSlots = [];

        while (currentDate < endTime) {
          const formattedTime = currentDate.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          const day = currentDate.getDate();
          const month = currentDate.getMonth() + 1;
          const year = currentDate.getFullYear();

          const slotDate = `${day}_${month}_${year}`;

          const isBooked =
            bookedSlots[slotDate]?.includes(formattedTime) || false;

          if (!isBooked) {
            timeSlots.push({
              datetime: new Date(currentDate),
              time: formattedTime,
            });
          }

          currentDate.setMinutes(currentDate.getMinutes() + 30);
        }

        allSlots.push(timeSlots);
      }

      setDocSlots(allSlots);
      setSlotIndex(0);
      setSlotTime("");
    };

    getAvailableSlots();
  }, [docInfo]);

  // Book appointment
  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Please login to book your appointment");
      navigate("/login");
      window.scrollTo(0, 0);
      return;
    }

    if (!slotTime || !docSlots[slotIndex]?.length) {
      toast.warn("Please select an available time slot");
      return;
    }

    if (booking) return;

    const selectedSlot = docSlots[slotIndex].find(
      (slot) => slot.time === slotTime
    );

    if (!selectedSlot) {
      toast.warn("Please select a valid time slot");
      return;
    }

    try {
      setBooking(true);

      const date = selectedSlot.datetime;

      const day = date.getDate();
      const month = date.getMonth() + 1;
      const year = date.getFullYear();

      const slotDate = `${day}_${month}_${year}`;

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        {
          docId,
          slotDate,
          slotTime,
        },
        {
          headers: { token },
        }
      );

      if (data.success) {
        toast.success(data.message);
        await getDoctorsData();
        navigate("/my-appointments");
        window.scrollTo(0, 0);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || error.message || "Booking failed"
      );
    } finally {
      setBooking(false);
    }
  };

  if (!docInfo) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-[#6558F5]/10 flex items-center justify-center text-3xl text-[#6558F5] mb-4">
          ✚
        </div>
        <h2 className="text-xl font-bold text-[#101A38]">
          Doctor Not Found
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          This doctor profile is currently unavailable.
        </p>
        <button
          onClick={() => navigate("/doctors")}
          className="mt-5 px-7 py-3 rounded-full bg-[#6558F5] text-white text-sm hover:bg-[#5144DF] transition-all"
        >
          Browse Doctors
        </button>
      </div>
    );
  }

  const selectedDate = docSlots[slotIndex]?.[0]?.datetime;

  return (
    <div className="py-8">

      {/* Breadcrumb */}
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-[3px] uppercase text-[#6558F5] mb-2">
          MediNova / Appointment
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-[#101A38]">
          Book Your <span className="text-[#6558F5]">Appointment</span>
        </h1>
        <p className="text-gray-500 text-sm mt-2">
          Choose your preferred date and time to schedule your consultation.
        </p>
      </div>

      {/* Doctor Profile */}
      <div className="flex flex-col md:flex-row gap-6 bg-white rounded-3xl border border-gray-100 shadow-[0_10px_40px_rgba(16,26,56,0.07)] overflow-hidden">

        {/* Doctor Image */}
        <div className="relative md:w-[330px] shrink-0 bg-gradient-to-br from-[#6558F5]/10 to-[#38D9C5]/20">
          <img
            className="w-full h-[320px] md:h-full object-cover object-top"
            src={docInfo.image}
            alt={docInfo.name}
          />

          <div className="absolute bottom-4 left-4 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md text-xs font-semibold text-[#159F91] flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#38D9C5]" />
            Verified Specialist
          </div>
        </div>

        {/* Doctor Information */}
        <div className="flex-1 p-6 md:p-9">

          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl md:text-3xl font-bold text-[#101A38]">
              {docInfo.name}
            </h2>

            <img
              className="w-6"
              src={assets.verified_icon}
              alt="Verified"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-3">
            <p className="text-sm text-gray-500">
              {docInfo.degree} · {docInfo.speciality}
            </p>

            <span className="px-3 py-1 rounded-full bg-[#6558F5]/10 text-[#6558F5] text-xs font-semibold">
              {docInfo.experience}
            </span>
          </div>

          <div className="mt-7">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-[#101A38]">About Doctor</h3>
              <img className="w-4" src={assets.info_icon} alt="" />
            </div>

            <p className="text-sm text-gray-500 leading-7">
              {docInfo.about || "Doctor information is currently unavailable."}
            </p>
          </div>

          {/* Fee */}
          <div className="mt-7 p-4 rounded-2xl bg-gradient-to-r from-[#6558F5]/10 to-[#38D9C5]/10 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-gray-500">Consultation Fee</p>
              <p className="text-2xl font-bold text-[#101A38] mt-1">
                {currencySymbol}{docInfo.fees}
              </p>
            </div>

            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl shadow-sm">
              ₹
            </div>
          </div>
        </div>
      </div>

      {/* Booking Section */}
      <div className="mt-10 bg-white rounded-3xl border border-gray-100 shadow-[0_10px_40px_rgba(16,26,56,0.05)] p-6 md:p-8">

        <div className="mb-7">
          <p className="text-xs font-semibold tracking-[2px] uppercase text-[#6558F5]">
            Schedule a Visit
          </p>
          <h2 className="text-2xl font-bold text-[#101A38] mt-2">
            Select Date & Time
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Available appointment slots for the next 7 days.
          </p>
        </div>

        {/* Date Selection */}
        <h3 className="text-sm font-semibold text-[#101A38] mb-4">
          Choose a Date
        </h3>

        <div className="flex gap-3 overflow-x-auto pb-3">
          {docSlots.map((item, index) => {
            const date = item[0]?.datetime;
            const active = slotIndex === index;

            return (
              <button
                key={index}
                disabled={!date}
                onClick={() => {
                  setSlotIndex(index);
                  setSlotTime("");
                }}
                className={`min-w-[78px] h-[100px] rounded-2xl flex flex-col items-center justify-center gap-2 border transition-all duration-300 ${
                  active
                    ? "bg-gradient-to-br from-[#6558F5] to-[#8176FF] text-white border-transparent shadow-lg shadow-[#6558F5]/25 scale-105"
                    : "bg-[#F7F8FF] text-[#101A38] border-gray-100 hover:border-[#6558F5]/40"
                }`}
              >
                <span className={`text-xs font-semibold ${active ? "text-white/80" : "text-gray-400"}`}>
                  {date ? daysOfWeek[date.getDay()] : "N/A"}
                </span>

                <span className="text-2xl font-bold">
                  {date ? date.getDate() : "—"}
                </span>

                <span className={`text-xs ${active ? "text-white/80" : "text-gray-400"}`}>
                  {date ? date.toLocaleDateString("en-US", { month: "short" }) : ""}
                </span>
              </button>
            );
          })}
        </div>

        {/* Time Selection */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-[#101A38] mb-4">
            Choose a Time
          </h3>

          <div className="flex flex-wrap gap-3">
            {docSlots[slotIndex]?.length > 0 ? (
              docSlots[slotIndex].map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSlotTime(item.time)}
                  className={`px-5 py-3 rounded-xl text-sm font-medium border transition-all duration-300 ${
                    slotTime === item.time
                      ? "bg-[#6558F5] text-white border-[#6558F5] shadow-md shadow-[#6558F5]/20"
                      : "bg-white text-gray-600 border-gray-200 hover:border-[#6558F5] hover:text-[#6558F5]"
                  }`}
                >
                  {item.time.toLowerCase()}
                </button>
              ))
            ) : (
              <div className="w-full py-7 text-center rounded-2xl bg-[#F7F8FF] border border-dashed border-gray-200">
                <p className="text-gray-500 text-sm">
                  No available slots for this date.
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Please select another date.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Booking Summary */}
        <div className="mt-8 p-5 rounded-2xl bg-[#F7F8FF] border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">
              Your Selection
            </p>

            <p className="text-sm font-semibold text-[#101A38] mt-2">
              {selectedDate
                ? selectedDate.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "Select a date"}
              {slotTime ? ` · ${slotTime}` : ""}
            </p>
          </div>

          <button
            onClick={bookAppointment}
            disabled={!slotTime || booking}
            className="w-full sm:w-auto px-9 py-3.5 rounded-full bg-gradient-to-r from-[#6558F5] to-[#8176FF] text-white text-sm font-semibold shadow-lg shadow-[#6558F5]/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {booking ? "Booking..." : "Confirm Appointment →"}
          </button>
        </div>

      </div>

      {/* Related Doctors */}
      <div className="mt-16">
        <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
      </div>

    </div>
  );
};

export default Appointment;

