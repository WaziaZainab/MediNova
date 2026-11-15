
import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, SetDocImg] = useState(false);
  const [name, SetName] = useState("");
  const [email, SetEmail] = useState("");
  const [password, SetPassword] = useState("");
  const [experience, SetExperience] = useState("1 Year");
  const [fees, SetFees] = useState("");
  const [about, SetAbout] = useState("");
  const [speciality, SetSpeciality] = useState("General physician");
  const [degree, SetDegree] = useState("");
  const [address1, SetAddress1] = useState("");
  const [address2, SetAddress2] = useState("");
  const [loading, setLoading] = useState(false);

  const { backendUrl, aToken } = useContext(AdminContext);

  const inputClass =
    "w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-[#101A38] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-violet-200 focus:border-[#6558F5] focus:bg-white focus:ring-4 focus:ring-violet-100";

  const labelClass = "mb-2 block text-sm font-semibold text-[#101A38]";

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!docImg) {
      return toast.error("Please upload a doctor picture");
    }

    if (loading) return;

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("experience", experience);
      formData.append("fees", Number(fees));
      formData.append("about", about);
      formData.append("speciality", speciality);
      formData.append("degree", degree);
      formData.append(
        "address",
        JSON.stringify({ line1: address1, line2: address2 })
      );

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        formData,
        { headers: { aToken } }
      );

      if (data.success) {
        toast.success(data.message);
        SetDocImg(false);
        SetName("");
        SetEmail("");
        SetPassword("");
        SetExperience("1 Year");
        SetFees("");
        SetAbout("");
        SetSpeciality("General physician");
        SetDegree("");
        SetAddress1("");
        SetAddress2("");

        const fileInput = document.getElementById("doc-img");
        if (fileInput) fileInput.value = "";
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F4F7FF] px-3 py-4 sm:px-5 sm:py-6 md:px-7 lg:px-9">
      <style>{`
        @keyframes formEnter {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes uploadPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(101,88,245,.16);
          }
          50% {
            box-shadow: 0 0 0 9px rgba(101,88,245,0);
          }
        }

        .form-enter {
          animation: formEnter .6s ease-out both;
        }

        .upload-pulse {
          animation: uploadPulse 2.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .form-enter, .upload-pulse {
            animation: none;
          }
        }
      `}</style>

      {/* Page Heading */}
      <div className="form-enter mb-6 sm:mb-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-600 sm:text-xs">
          Doctor Management
        </p>

        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101A38] sm:text-3xl">
          Add New Doctor
        </h1>

        <p className="mt-2 max-w-xl text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
          Register a healthcare professional and add their details to
          MediNova.
        </p>
      </div>

      {/* Main Form */}
      <form
        onSubmit={onSubmitHandler}
        className="form-enter mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm sm:rounded-[24px]"
      >
        {/* Form Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#101A38] via-[#29245F] to-[#6558F5] px-4 py-6 text-white sm:px-7 sm:py-7 md:px-9">
          <div className="absolute -right-10 -top-20 h-48 w-48 rounded-full bg-violet-300/20 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200 sm:text-xs">
              New Registration
            </span>

            <h2 className="mt-2 text-xl font-bold sm:text-2xl">
              Doctor Information
            </h2>

            <p className="mt-1 max-w-lg text-xs leading-5 text-indigo-100 sm:text-sm sm:leading-6">
              Fill in the information below to create a doctor profile.
            </p>
          </div>
        </div>

        <div className="space-y-6 p-4 sm:space-y-8 sm:p-6 md:p-8 lg:p-9">

          {/* Profile Picture */}
          <section>
            <div className="mb-4">
              <h3 className="text-sm font-bold text-[#101A38] sm:text-base">
                Profile Picture
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Upload a clear professional photograph.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-violet-200 bg-violet-50/40 p-4 text-center sm:flex-row sm:items-center sm:gap-5 sm:p-5 sm:text-left">
              <label
                htmlFor="doc-img"
                className="upload-pulse group relative flex h-24 w-24 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md transition-all duration-300 hover:scale-105"
              >
                <img
                  src={
                    docImg
                      ? URL.createObjectURL(docImg)
                      : assets.upload_area
                  }
                  alt="Doctor preview"
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-[#101A38]/50 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="text-xs font-semibold text-white">
                    Change
                  </span>
                </div>
              </label>

              <input
                onChange={(e) =>
                  SetDocImg(e.target.files?.[0] || false)
                }
                type="file"
                id="doc-img"
                accept="image/*"
                hidden
              />

              <div className="min-w-0">
                <label
                  htmlFor="doc-img"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6558F5] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-violet-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5143E8] sm:text-sm"
                >
                  <span>↑</span>
                  Upload Photo
                </label>

                <p className="mt-2 text-xs text-slate-400">
                  JPG, PNG or other image formats
                </p>

                <p className="mt-1 max-w-[220px] truncate text-xs font-medium text-violet-600">
                  {docImg ? docImg.name : "No image selected"}
                </p>
              </div>
            </div>
          </section>

          <div className="h-px bg-slate-100" />

          {/* Personal Information */}
          <section>
            <div className="mb-5">
              <h3 className="text-sm font-bold text-[#101A38] sm:text-base">
                Personal & Account Details
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Basic details and login credentials.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              <div className="min-w-0">
                <label className={labelClass}>Doctor Name</label>
                <input
                  onChange={(e) => SetName(e.target.value)}
                  value={name}
                  className={inputClass}
                  type="text"
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className={labelClass}>Email Address</label>
                <input
                  onChange={(e) => SetEmail(e.target.value)}
                  value={email}
                  className={inputClass}
                  type="email"
                  placeholder="doctor@example.com"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className={labelClass}>Account Password</label>
                <input
                  onChange={(e) => SetPassword(e.target.value)}
                  value={password}
                  className={inputClass}
                  type="password"
                  placeholder="Create a password"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className={labelClass}>Consultation Fees (₹)</label>
                <input
                  onChange={(e) => SetFees(e.target.value)}
                  value={fees}
                  className={inputClass}
                  type="number"
                  min="0"
                  placeholder="Enter consultation fee"
                  required
                />
              </div>
            </div>
          </section>

          <div className="h-px bg-slate-100" />

          {/* Professional Details */}
          <section>
            <div className="mb-5">
              <h3 className="text-sm font-bold text-[#101A38] sm:text-base">
                Professional Details
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Medical qualification and specialization.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              <div className="min-w-0">
                <label className={labelClass}>Speciality</label>
                <select
                  onChange={(e) => SetSpeciality(e.target.value)}
                  value={speciality}
                  className={inputClass}
                >
                  <option value="General physician">General physician</option>
                  <option value="Gynecologist">Gynecologist</option>
                  <option value="Dermatologist">Dermatologist</option>
                  <option value="Pediatricians">Pediatricians</option>
                  <option value="Neurologist">Neurologist</option>
                  <option value="Gastroenterologist">Gastroenterologist</option>
                </select>
              </div>

              <div className="min-w-0">
                <label className={labelClass}>Experience</label>
                <select
                  onChange={(e) => SetExperience(e.target.value)}
                  value={experience}
                  className={inputClass}
                >
                  {Array.from({ length: 10 }, (_, i) => (
                    <option key={i + 1} value={`${i + 1} Year`}>
                      {i + 1} {i === 0 ? "Year" : "Years"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0 md:col-span-2">
                <label className={labelClass}>Education / Degree</label>
                <input
                  onChange={(e) => SetDegree(e.target.value)}
                  value={degree}
                  className={inputClass}
                  type="text"
                  placeholder="e.g. MBBS, MD, MS"
                  required
                />
              </div>
            </div>
          </section>

          <div className="h-px bg-slate-100" />

          {/* Clinic Address */}
          <section>
            <div className="mb-5">
              <h3 className="text-sm font-bold text-[#101A38] sm:text-base">
                Clinic Address
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Enter the doctor's clinic or workplace address.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4">
              <div className="min-w-0">
                <label className={labelClass}>Address Line 1</label>
                <input
                  onChange={(e) => SetAddress1(e.target.value)}
                  value={address1}
                  className={inputClass}
                  type="text"
                  placeholder="Street, building or clinic name"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className={labelClass}>Address Line 2</label>
                <input
                  onChange={(e) => SetAddress2(e.target.value)}
                  value={address2}
                  className={inputClass}
                  type="text"
                  placeholder="City, state or additional details"
                  required
                />
              </div>
            </div>
          </section>

          <div className="h-px bg-slate-100" />

          {/* About Doctor */}
          <section>
            <div className="mb-4">
              <h3 className="text-sm font-bold text-[#101A38] sm:text-base">
                About the Doctor
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                A short professional introduction and description.
              </p>
            </div>

            <textarea
              onChange={(e) => SetAbout(e.target.value)}
              value={about}
              className={`${inputClass} resize-y`}
              placeholder="Write about the doctor's qualifications, expertise and experience..."
              rows={5}
              required
            />
          </section>

          {/* Submit */}
          <div className="flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center text-xs text-slate-400 sm:text-left">
              Please verify all details before submitting.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6558F5] to-[#5143E8] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Adding Doctor...
                </>
              ) : (
                <>
                  <span className="text-lg">+</span>
                  Add Doctor
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddDoctor;
