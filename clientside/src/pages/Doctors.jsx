
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const specialities = [
  "General physician",
  "Gynecologist",
  "Dermatologist",
  "Pediatricians",
  "Neurologist",
  "Gastroenterologist",
];

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);

  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  useEffect(() => {
    if (speciality) {
      setFilterDoc(
        doctors.filter((doc) => doc.speciality === speciality)
      );
    } else {
      setFilterDoc(doctors);
    }
  }, [doctors, speciality]);

  const handleSpeciality = (item) => {
    navigate(
      speciality === item ? "/doctors" : `/doctors/${item}`
    );
    setShowFilter(false);
  };

  const openAppointment = (id) => {
    navigate(`/appointment/${id}`);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen py-10">

      {/* Page Heading */}
      <div className="mb-10">
        <p className="text-sm font-semibold tracking-[3px] text-[#6558F5] uppercase mb-3">
          MediNova / Our Specialists
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#101A38]">
          Find Your <span className="text-[#6558F5]">Doctor</span>
        </h1>

        <p className="text-gray-500 mt-3 text-sm md:text-base">
          Browse our experienced specialists and find the right care for you.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start gap-7">

        {/* Mobile Filter Button */}
        <button
          className="sm:hidden flex items-center justify-between w-full px-5 py-3 rounded-xl border border-[#6558F5]/20 bg-[#6558F5]/5 text-[#101A38] font-medium"
          onClick={() => setShowFilter((prev) => !prev)}
        >
          <span>Filter by Speciality</span>
          <span className={`transition-transform duration-300 ${showFilter ? "rotate-180" : ""}`}>
            ↓
          </span>
        </button>

        {/* Sidebar */}
        <aside
          className={`w-full sm:w-64 shrink-0 ${
            showFilter ? "flex" : "hidden sm:flex"
          } flex-col gap-3 p-4 rounded-2xl bg-white border border-gray-100 shadow-[0_8px_30px_rgba(16,26,56,0.06)]`}
        >
          <h2 className="text-lg font-bold text-[#101A38] px-2 mb-2">
            Specialities
          </h2>

          <button
            onClick={() => {
              navigate("/doctors");
              setShowFilter(false);
            }}
            className={`text-left px-4 py-3 rounded-xl text-sm transition-all duration-300 ${
              !speciality
                ? "bg-gradient-to-r from-[#6558F5] to-[#8176FF] text-white shadow-lg shadow-[#6558F5]/20"
                : "text-gray-600 hover:bg-[#6558F5]/5 hover:text-[#6558F5]"
            }`}
          >
            All Doctors
          </button>

          {specialities.map((item) => (
            <button
              key={item}
              onClick={() => handleSpeciality(item)}
              className={`text-left px-4 py-3 rounded-xl text-sm transition-all duration-300 ${
                speciality === item
                  ? "bg-gradient-to-r from-[#6558F5] to-[#8176FF] text-white shadow-lg shadow-[#6558F5]/20"
                  : "text-gray-600 hover:bg-[#6558F5]/5 hover:text-[#6558F5]"
              }`}
            >
              {item}
            </button>
          ))}
        </aside>

        {/* Doctors Grid */}
        <div className="flex-1 w-full">

          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-gray-500">
              Showing <span className="font-semibold text-[#101A38]">{filterDoc.length}</span> doctors
            </p>

            <span className="text-xs px-3 py-2 rounded-full bg-[#38D9C5]/10 text-[#159F91] font-medium">
              Trusted Specialists
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

            {filterDoc.map((item, index) => (
              <div
                onClick={() => openAppointment(item._id)}
                key={item._id || index}
                style={{ animationDelay: `${index * 70}ms` }}
                className="doctor-card group bg-white border border-gray-100 rounded-2xl overflow-hidden cursor-pointer shadow-[0_5px_20px_rgba(16,26,56,0.04)] hover:shadow-[0_15px_35px_rgba(101,88,245,0.15)] hover:-translate-y-2 transition-all duration-500"
              >

                {/* Doctor Image */}
                <div className="relative overflow-hidden bg-[#F0F2FF]">
                  <img
                    className="w-full aspect-[4/4.2] object-cover object-top group-hover:scale-110 transition-transform duration-700"
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101A38]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div
                    className={`absolute top-3 right-3 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md ${
                      item.available
                        ? "bg-white/95 text-[#159F91]"
                        : "bg-white/95 text-gray-500"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        item.available
                          ? "bg-[#38D9C5] animate-pulse"
                          : "bg-gray-400"
                      }`}
                    />
                    {item.available ? "Available" : "Unavailable"}
                  </div>
                </div>

                {/* Doctor Details */}
                <div className="p-4">
                  <p className="text-[#101A38] text-lg font-bold truncate group-hover:text-[#6558F5] transition-colors">
                    {item.name}
                  </p>

                  <p className="text-gray-500 text-sm mt-1">
                    {item.speciality}
                  </p>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-gray-400">
                      View Profile
                    </span>

                    <span className="w-8 h-8 rounded-full bg-[#6558F5]/10 text-[#6558F5] flex items-center justify-center group-hover:bg-[#6558F5] group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                      →
                    </span>
                  </div>
                </div>
              </div>
            ))}

          </div>

          {/* Empty State */}
          {filterDoc.length === 0 && (
            <div className="w-full py-20 flex flex-col items-center justify-center text-center bg-[#F7F8FF] rounded-2xl border border-dashed border-[#6558F5]/20">
              <div className="w-16 h-16 rounded-full bg-[#6558F5]/10 text-[#6558F5] flex items-center justify-center text-3xl mb-4">
                ✚
              </div>

              <h3 className="text-xl font-bold text-[#101A38]">
                No Doctors Found
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                No doctors are currently listed under this speciality.
              </p>

              <button
                onClick={() => navigate("/doctors")}
                className="mt-6 px-6 py-3 rounded-full bg-[#6558F5] text-white text-sm font-medium hover:bg-[#5144DF] hover:shadow-lg transition-all"
              >
                View All Doctors
              </button>
            </div>
          )}

        </div>
      </div>

      <style>{`
        .doctor-card {
          animation: cardAppear 0.6s ease both;
        }

        @keyframes cardAppear {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .doctor-card {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Doctors;
