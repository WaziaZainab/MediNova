
import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { DoctorContext } from "../context/DoctorContext";

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  const adminLinks = [
    {
      name: "Dashboard",
      path: "/admin-dashboard",
      icon: assets.home_icon,
    },
    {
      name: "Appointments",
      path: "/all-appointments",
      icon: assets.appointment_icon,
    },
    {
      name: "Add Doctor",
      path: "/add-doctor",
      icon: assets.add_icon,
    },
    {
      name: "Doctors List",
      path: "/doctor-list",
      icon: assets.people_icon,
    },
  ];

  const doctorLinks = [
    {
      name: "Dashboard",
      path: "/doctor-dashboard",
      icon: assets.home_icon,
    },
    {
      name: "Appointments",
      path: "/doctor-appointments",
      icon: assets.appointment_icon,
    },
    {
      name: "My Profile",
      path: "/doctor-profile",
      icon: assets.people_icon,
    },
  ];

  const links = aToken ? adminLinks : doctorLinks;

  return (
    <aside className="relative min-h-screen w-[72px] shrink-0 border-r border-slate-200 bg-white px-2 py-6 transition-all duration-300 sm:w-[82px] md:w-[260px] md:px-4">
      <style>{`
        @keyframes sidebarEnter {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .sidebar-link {
          animation: sidebarEnter 0.45s ease-out both;
        }

        .sidebar-link:nth-child(2) { animation-delay: 0.07s; }
        .sidebar-link:nth-child(3) { animation-delay: 0.14s; }
        .sidebar-link:nth-child(4) { animation-delay: 0.21s; }

        @media (prefers-reduced-motion: reduce) {
          .sidebar-link {
            animation: none;
          }
        }
      `}</style>

      {(aToken || dToken) && (
        <>
          {/* Sidebar Heading */}
          <div className="mb-7 hidden px-3 md:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-500">
              Workspace
            </p>
            <h2 className="mt-1 text-sm font-bold text-[#101A38]">
              {aToken ? "Admin Panel" : "Doctor Panel"}
            </h2>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            {links.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-link group relative flex items-center justify-center gap-3 overflow-hidden rounded-xl px-2 py-3.5 transition-all duration-300 md:justify-start md:px-4 ${
                    isActive
                      ? "bg-gradient-to-r from-[#6558F5]/15 to-[#38D9C5]/10 text-[#6558F5] shadow-sm"
                      : "text-slate-500 hover:bg-slate-50 hover:text-[#6558F5]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Active Indicator */}
                    {isActive && (
                      <span className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-[#6558F5]" />
                    )}

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                        isActive
                          ? "bg-white shadow-sm"
                          : "bg-slate-50 group-hover:bg-violet-50"
                      }`}
                    >
                      <img
                        src={item.icon}
                        alt=""
                        className={`h-5 w-5 object-contain transition-transform duration-300 group-hover:scale-110 ${
                          isActive ? "opacity-100" : "opacity-70"
                        }`}
                      />
                    </span>

                    <span
                      className={`hidden flex-1 text-sm md:block ${
                        isActive ? "font-bold" : "font-medium"
                      }`}
                    >
                      {item.name}
                    </span>

                    {isActive && (
                      <span className="hidden h-2 w-2 rounded-full bg-[#38D9C5] shadow-[0_0_7px_#38D9C5] md:block" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Bottom Info */}
          <div className="absolute bottom-7 left-3 right-3 hidden rounded-2xl bg-gradient-to-br from-[#101A38] to-[#29245F] p-4 text-white md:block">
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <span className="text-sm font-bold text-[#38D9C5]">M</span>
            </div>

            <p className="text-xs font-semibold">MediNova</p>
            <p className="mt-1 text-[10px] leading-4 text-slate-300">
              Modern care. Connected to you.
            </p>
          </div>
        </>
      )}
    </aside>
  );
};

export default Sidebar;

