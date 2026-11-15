
import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const MyProfile = () => {
  const {
    userData,
    setUserData,
    token,
    backendUrl,
    loadUserProfileData,
  } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [originalData, setOriginalData] = useState(null);

  const handleEdit = () => {
    setOriginalData(JSON.parse(JSON.stringify(userData)));
    setIsEdit(true);
  };

  const handleCancel = () => {
    if (originalData) setUserData(originalData);
    setImage(false);
    setIsEdit(false);
    setOriginalData(null);
  };

  const updateUserProfileData = async () => {
    if (!userData.name?.trim()) {
      toast.error("Please enter your name");
      return;
    }

    try {
      setSaving(true);

      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("phone", userData.phone || "");
      formData.append(
        "address",
        JSON.stringify(userData.address || { line1: "", line2: "" })
      );
      formData.append("gender", userData.gender || "");
      formData.append("dob", userData.dob || "");

      if (image) formData.append("image", image);

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message || "Profile updated successfully");
        await loadUserProfileData();
        setIsEdit(false);
        setImage(false);
        setOriginalData(null);
      } else {
        toast.error(data.message || "Unable to update profile");
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  if (!userData) return null;

  const profileImage = image
    ? URL.createObjectURL(image)
    : userData.image;

  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-[#6558F5] focus:bg-white focus:ring-4 focus:ring-violet-100";

  const labelStyle =
    "mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500";

  return (
    <div className="min-h-screen overflow-hidden bg-[#F4F7FF] px-4 py-12 sm:px-8 lg:px-12">

      <style>{`
        @keyframes profileEnter {
          from { opacity: 0; transform: translateY(35px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes profileFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes profileGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(101,88,245,.18); }
          50% { box-shadow: 0 0 38px rgba(56,217,197,.35); }
        }

        @keyframes profileShine {
          0% { transform: translateX(-150%) rotate(20deg); }
          100% { transform: translateX(250%) rotate(20deg); }
        }

        @keyframes profilePulse {
          0%, 100% { opacity: .35; transform: scale(1); }
          50% { opacity: .8; transform: scale(1.12); }
        }

        @keyframes profileFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .profile-enter {
          animation: profileEnter .8s cubic-bezier(.2,.8,.2,1) both;
        }

        .profile-delay-1 { animation-delay: .12s; }
        .profile-delay-2 { animation-delay: .24s; }
        .profile-delay-3 { animation-delay: .36s; }

        .profile-float {
          animation: profileFloat 5s ease-in-out infinite;
        }

        .profile-glow {
          animation: profileGlow 3s ease-in-out infinite;
        }

        .profile-shine {
          position: relative;
          overflow: hidden;
        }

        .profile-shine::after {
          content: "";
          position: absolute;
          top: -80%;
          left: 0;
          width: 35%;
          height: 260%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent);
          animation: profileShine 5s ease-in-out infinite;
          pointer-events: none;
        }

        .profile-section {
          animation: profileEnter .7s ease both;
          transition: transform .3s ease, box-shadow .3s ease;
        }

        .profile-section:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 35px rgba(16,26,56,.07);
        }

        .profile-field {
          transition: all .25s ease;
        }

        .profile-field:hover {
          border-color: rgba(101,88,245,.35);
          transform: translateX(3px);
        }

        @media (prefers-reduced-motion: reduce) {
          .profile-enter, .profile-float, .profile-glow,
          .profile-shine::after, .profile-section {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="profile-enter mb-9">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#38D9C5]" />
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#6558F5]">
              Your Personal Space
            </p>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#101A38] sm:text-4xl">
            My <span className="bg-gradient-to-r from-[#6558F5] to-[#38BFB2] bg-clip-text text-transparent">Profile</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Everything about you, in one place. Keep your personal details
            updated for a smoother healthcare experience.
          </p>
        </div>

        {/* Main Card */}
        <div className="profile-enter profile-delay-1 overflow-hidden rounded-[28px] border border-white bg-white shadow-[0_20px_70px_rgba(16,26,56,.08)]">

          {/* Animated Banner */}
          <div className="profile-shine relative h-44 overflow-hidden bg-gradient-to-br from-[#101A38] via-[#302D75] to-[#6558F5] sm:h-52">

            <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -right-1 top-2 h-40 w-40 rounded-full border border-white/10" />

            <div className="profile-float absolute -left-12 bottom-[-90px] h-64 w-64 rounded-full bg-[#38D9C5]/15 blur-3xl" />
            <div className="absolute right-1/4 top-5 h-32 w-32 animate-pulse rounded-full bg-violet-300/10 blur-2xl" />

            <div className="absolute left-6 top-7 z-10 sm:left-10 sm:top-9">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[.25em] text-white backdrop-blur-md">
                ✦ MediNova Member
              </span>

              <h2 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                Your health. Your identity.
              </h2>

              <p className="mt-2 text-xs text-white/65 sm:text-sm">
                Modern care. Connected to you.
              </p>
            </div>
          </div>

          <div className="px-5 pb-9 sm:px-10">

            {/* Identity */}
            <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">

                {/* Animated Avatar */}
                <div className="profile-glow group relative h-32 w-32 shrink-0 rounded-[26px] border-[5px] border-white bg-white sm:h-36 sm:w-36">

                  <img
                    src={profileImage}
                    alt="Profile"
                    className="h-full w-full rounded-[20px] bg-slate-100 object-cover transition duration-500 group-hover:scale-105"
                  />

                  {isEdit && (
                    <label
                      htmlFor="profile-image"
                      className="absolute -bottom-2 -right-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border-2 border-white bg-[#6558F5] shadow-lg transition duration-300 hover:scale-110 hover:rotate-6 hover:bg-[#5144E8]"
                    >
                      <img
                        src={assets.upload_icon}
                        alt="Upload"
                        className="h-5 w-5 brightness-0 invert"
                      />
                      <input
                        id="profile-image"
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setImage(file);
                        }}
                      />
                    </label>
                  )}
                </div>

                <div className="pb-1 profile-enter profile-delay-2">
                  <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#6558F5]">
                    {isEdit ? "Update your details" : "Welcome back"}
                  </p>

                  {isEdit ? (
                    <input
                      type="text"
                      value={userData.name || ""}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="Your full name"
                      className="mt-2 w-full max-w-sm rounded-xl border border-slate-200 px-3 py-2 text-xl font-bold text-[#101A38] outline-none focus:border-[#6558F5] focus:ring-4 focus:ring-violet-100 sm:text-2xl"
                    />
                  ) : (
                    <h2 className="mt-1 text-2xl font-extrabold text-[#101A38] sm:text-3xl">
                      {userData.name}
                    </h2>
                  )}

                  <p className="mt-1 text-sm text-slate-500">
                    {userData.email}
                  </p>
                </div>
              </div>

              {!isEdit && (
                <button
                  onClick={handleEdit}
                  className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6558F5] to-[#5144E8] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-300"
                >
                  <span className="transition-transform duration-300 group-hover:rotate-12">✎</span>
                  Edit Profile
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>
              )}
            </div>

            <div className="my-9 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

            {/* Contact Section */}
            <section className="profile-section profile-delay-1 rounded-2xl border border-slate-100 bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl text-[#6558F5]">
                  ✉
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#6558F5]">
                    Stay Connected
                  </p>
                  <h3 className="text-lg font-bold text-[#101A38]">
                    Contact Information
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className={labelStyle}>Email Address</label>
                  <div className="profile-field flex min-h-[48px] items-center rounded-xl border border-slate-100 bg-slate-50 px-4 text-sm text-slate-500">
                    {userData.email || "Not provided"}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Email cannot be changed here.
                  </p>
                </div>

                <div>
                  <label className={labelStyle}>Phone Number</label>
                  {isEdit ? (
                    <input
                      type="text"
                      value={userData.phone || ""}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      placeholder="Enter phone number"
                      className={inputStyle}
                    />
                  ) : (
                    <div className="profile-field flex min-h-[48px] items-center rounded-xl border border-slate-100 bg-slate-50 px-4 text-sm text-slate-700">
                      {userData.phone || "Not provided"}
                    </div>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelStyle}>Address Line 1</label>
                  {isEdit ? (
                    <input
                      type="text"
                      value={userData.address?.line1 || ""}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: {
                            ...(prev.address || {}),
                            line1: e.target.value,
                          },
                        }))
                      }
                      placeholder="Street address"
                      className={inputStyle}
                    />
                  ) : (
                    <div className="profile-field flex min-h-[48px] items-center rounded-xl border border-slate-100 bg-slate-50 px-4 text-sm text-slate-700">
                      {userData.address?.line1 || "Not provided"}
                    </div>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelStyle}>Address Line 2</label>
                  {isEdit ? (
                    <input
                      type="text"
                      value={userData.address?.line2 || ""}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: {
                            ...(prev.address || {}),
                            line2: e.target.value,
                          },
                        }))
                      }
                      placeholder="City, state, postal code"
                      className={inputStyle}
                    />
                  ) : (
                    <div className="profile-field flex min-h-[48px] items-center rounded-xl border border-slate-100 bg-slate-50 px-4 text-sm text-slate-700">
                      {userData.address?.line2 || "Not provided"}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Basic Information */}
            <section className="profile-section profile-delay-2 mt-6 rounded-2xl border border-slate-100 bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-xl text-[#20B9A7]">
                  ♡
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#20B9A7]">
                    Personal Details
                  </p>
                  <h3 className="text-lg font-bold text-[#101A38]">
                    Basic Information
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className={labelStyle}>Gender</label>
                  {isEdit ? (
                    <select
                      value={userData.gender || ""}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          gender: e.target.value,
                        }))
                      }
                      className={inputStyle}
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    <div className="profile-field flex min-h-[48px] items-center rounded-xl border border-slate-100 bg-slate-50 px-4 text-sm text-slate-700">
                      {userData.gender || "Not provided"}
                    </div>
                  )}
                </div>

                <div>
                  <label className={labelStyle}>Date of Birth</label>
                  {isEdit ? (
                    <input
                      type="date"
                      value={userData.dob || ""}
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          dob: e.target.value,
                        }))
                      }
                      className={inputStyle}
                    />
                  ) : (
                    <div className="profile-field flex min-h-[48px] items-center rounded-xl border border-slate-100 bg-slate-50 px-4 text-sm text-slate-700">
                      {userData.dob || "Not provided"}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Save / Cancel */}
            {isEdit && (
              <div className="profile-enter mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-7 sm:flex-row sm:justify-end">
                <button
                  onClick={handleCancel}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-7 py-3 text-sm font-bold text-slate-600 transition duration-300 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  onClick={updateUserProfileData}
                  disabled={saving}
                  className="rounded-xl bg-gradient-to-r from-[#6558F5] to-[#5144E8] px-8 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Saving..." : "✓ Save Changes"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer Note */}
        <div className="profile-enter profile-delay-3 mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
          <span className="text-[#38BFB2]">✦</span>
          Your information stays connected to your MediNova experience.
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
