
import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getProfileData, backendUrl } =
    useContext(DoctorContext);

  const { currency } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateProfile = async () => {
    try {
      setLoading(true);

      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available,
      };

      const { data } = await axios.post(
        backendUrl + "/api/doctor/update-profile",
        updateData,
        { headers: { dToken } }
      );

      if (data.success) {
        toast.success(data.message);
        setIsEdit(false);
        getProfileData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (dToken) getProfileData();
  }, [dToken]);

  if (!profileData) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-gray-500">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#F4F7FF] px-3 py-5 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#6558F5] sm:text-sm sm:tracking-[3px]">
            MediNova / Doctor Portal
          </p>
          <h1 className="mt-2 text-2xl font-bold text-[#101A38] sm:text-3xl">
            My Profile
          </h1>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Manage your professional information and availability.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-lg shadow-indigo-100/40 sm:rounded-3xl">

          {/* Banner */}
          <div className="relative h-24 overflow-hidden bg-gradient-to-r from-[#101A38] via-[#403B9C] to-[#6558F5] sm:h-32">
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/20 sm:h-56 sm:w-56" />
            <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-[#38D9C5]/20 blur-3xl" />
          </div>

          <div className="flex flex-col gap-6 p-4 sm:p-6 lg:flex-row lg:gap-8 lg:p-8">

            {/* Doctor Image - Separate Container */}
            <div className="flex w-full shrink-0 justify-center lg:w-64 lg:justify-start">
              <div className="flex h-64 w-52 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-[#F4F7FF] shadow-xl sm:h-72 sm:w-60 lg:-mt-20">
                <img
                  src={profileData.image}
                  alt="Doctor Profile"
                  className="h-full w-full object-contain object-center"
                />
              </div>
            </div>

            {/* Doctor Details */}
            <div className="min-w-0 flex-1">

              {/* Name */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <h2 className="break-words text-2xl font-bold text-[#101A38] sm:text-3xl">
                    {profileData.name}
                  </h2>

                  <p className="mt-2 break-words text-sm text-gray-600">
                    {profileData.degree} · {profileData.speciality}
                  </p>

                  <span className="mt-3 inline-block rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-medium text-[#6558F5]">
                    {profileData.experience} Experience
                  </span>
                </div>

                <span
                  className={`w-fit shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
                    profileData.available
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {profileData.available ? "● Available" : "● Unavailable"}
                </span>
              </div>

              {/* About */}
              <div className="mt-7 rounded-2xl bg-[#F7F8FF] p-4 sm:p-5">
                <h3 className="mb-2 font-bold text-[#101A38]">
                  About Doctor
                </h3>
                <p className="break-words text-sm leading-7 text-gray-600">
                  {profileData.about || "No information added yet."}
                </p>
              </div>

              {/* Professional Details */}
              <div className="mt-6">
                <h3 className="mb-4 text-lg font-bold text-[#101A38]">
                  Professional Details
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {/* Fees */}
                  <div className="min-w-0 rounded-2xl border border-gray-100 p-4 transition hover:border-indigo-200 hover:shadow-md">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Appointment Fee
                    </label>

                    {isEdit ? (
                      <input
                        type="number"
                        min="0"
                        value={profileData.fees}
                        onChange={(e) =>
                          setProfileData((prev) => ({
                            ...prev,
                            fees: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-indigo-200 px-3 py-2 text-sm outline-none focus:border-[#6558F5]"
                      />
                    ) : (
                      <p className="text-xl font-bold text-[#6558F5]">
                        {currency} {profileData.fees}
                      </p>
                    )}
                  </div>

                  {/* Speciality */}
                  <div className="min-w-0 rounded-2xl border border-gray-100 p-4 transition hover:border-indigo-200 hover:shadow-md">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Speciality
                    </label>
                    <p className="break-words font-semibold text-[#101A38]">
                      {profileData.speciality}
                    </p>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="mt-6">
                <h3 className="mb-4 text-lg font-bold text-[#101A38]">
                  Clinic Address
                </h3>

                <div className="rounded-2xl border border-gray-100 p-4 sm:p-5">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Address Line 1
                  </label>

                  {isEdit ? (
                    <input
                      type="text"
                      value={profileData.address?.line1 || ""}
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          address: {
                            ...prev.address,
                            line1: e.target.value,
                          },
                        }))
                      }
                      className="w-full rounded-xl border border-indigo-200 px-3 py-2 text-sm outline-none focus:border-[#6558F5]"
                    />
                  ) : (
                    <p className="break-words text-sm text-gray-700">
                      {profileData.address?.line1 || "Not added"}
                    </p>
                  )}

                  <label className="mb-2 mt-5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Address Line 2
                  </label>

                  {isEdit ? (
                    <input
                      type="text"
                      value={profileData.address?.line2 || ""}
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          address: {
                            ...prev.address,
                            line2: e.target.value,
                          },
                        }))
                      }
                      className="w-full rounded-xl border border-indigo-200 px-3 py-2 text-sm outline-none focus:border-[#6558F5]"
                    />
                  ) : (
                    <p className="break-words text-sm text-gray-700">
                      {profileData.address?.line2 || "Not added"}
                    </p>
                  )}
                </div>
              </div>

              {/* Availability */}
              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold text-[#101A38]">
                    Appointment Availability
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Allow patients to book appointments with you.
                  </p>
                </div>

                <label className="flex cursor-pointer items-center gap-3">
                  <span className="text-sm font-medium text-gray-600">
                    {profileData.available ? "Available" : "Unavailable"}
                  </span>

                  <input
                    type="checkbox"
                    checked={Boolean(profileData.available)}
                    disabled={!isEdit}
                    onChange={() =>
                      setProfileData((prev) => ({
                        ...prev,
                        available: !prev.available,
                      }))
                    }
                    className="h-5 w-5 accent-[#6558F5] disabled:cursor-not-allowed"
                  />
                </label>
              </div>

              {/* Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                {isEdit ? (
                  <>
                    <button
                      onClick={updateProfile}
                      disabled={loading}
                      className="w-full rounded-full bg-gradient-to-r from-[#6558F5] to-[#403B9C] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 disabled:opacity-60 sm:w-auto"
                    >
                      {loading ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      onClick={() => {
                        setIsEdit(false);
                        getProfileData();
                      }}
                      disabled={loading}
                      className="w-full rounded-full border border-gray-200 px-8 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 sm:w-auto"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsEdit(true)}
                    className="w-full rounded-full bg-gradient-to-r from-[#6558F5] to-[#403B9C] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 sm:w-auto"
                  >
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes profileEnter {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .min-h-screen > div {
          animation: profileEnter 0.5s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .min-h-screen > div {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default DoctorProfile;

