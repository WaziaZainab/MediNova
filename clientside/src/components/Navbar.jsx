import React, { useContext, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken, userData } = useContext(AppContext);
  const [showMenu, setShowMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
    setShowProfile(false);
    navigate("/");
  };

  const navItems = [
    { name: "HOME", path: "/" },
    { name: "ALL DOCTORS", path: "/doctors" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  const linkClass = ({ isActive }) =>
    `relative py-2 transition-all duration-300 ${
      isActive
        ? "text-[#6558F5] font-semibold"
        : "text-[#34405E] hover:text-[#6558F5]"
    }`;

  return (
    <nav className="relative z-30 flex items-center justify-between py-4 mb-6 border-b border-[#E8EBF5]">

      {/* MediNova Brand */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-2 cursor-pointer group"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6558F5] to-[#38D9C5] flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-[#6558F5]/20 group-hover:rotate-12 transition-transform duration-300">
          M
        </div>

        <span className="text-2xl font-bold tracking-tight text-[#101A38]">
          Medi<span className="text-[#6558F5]">Nova</span>
        </span>
      </div>

      {/* Desktop Navigation */}
      <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink to={item.path} className={linkClass}>
              {item.name}
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-[#6558F5] to-[#38D9C5] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Account Section */}
      <div className="flex items-center gap-4">

        {token && userData ? (
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 rounded-full p-1.5 hover:bg-[#F1F2FF] transition-all duration-300"
            >
              <img
                className="w-9 h-9 rounded-full object-cover border-2 border-[#6558F5]/30"
                src={userData.image}
                alt="Profile"
              />
              <span className="hidden sm:block text-sm font-medium text-[#101A38]">
                {userData.name?.split(" ")[0]}
              </span>
              <span className="text-[#6558F5] text-xs">▼</span>
            </button>

            {showProfile && (
              <div className="absolute right-0 top-14 w-52 bg-white rounded-2xl shadow-xl border border-[#E8EBF5] p-2 animate-fade-in">
                <button
                  onClick={() => {
                    navigate("/my-profile");
                    setShowProfile(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-[#F1F2FF] hover:text-[#6558F5] transition"
                >
                  My Profile
                </button>

                <button
                  onClick={() => {
                    navigate("/my-appointments");
                    setShowProfile(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-[#F1F2FF] hover:text-[#6558F5] transition"
                >
                  My Appointments
                </button>

                <div className="border-t border-gray-100 my-1" />

                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-50 transition"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="hidden md:block bg-gradient-to-r from-[#6558F5] to-[#5145D9] text-white px-7 py-3 rounded-full font-medium shadow-lg shadow-[#6558F5]/20 hover:shadow-[#6558F5]/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            Create Account
          </button>
        )}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setShowMenu(true)}
          className="md:hidden text-[#101A38] text-2xl"
          aria-label="Open menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 md:hidden bg-[#101A38]/50 backdrop-blur-sm transition-opacity duration-300 ${
          showMenu ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setShowMenu(false)}
      >
        <div
          className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-white p-6 shadow-2xl transition-transform duration-300 ${
            showMenu ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-10">
            <div
              onClick={() => {
                navigate("/");
                setShowMenu(false);
              }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6558F5] to-[#38D9C5] flex items-center justify-center text-white font-bold">
                M
              </div>
              <span className="text-xl font-bold text-[#101A38]">
                Medi<span className="text-[#6558F5]">Nova</span>
              </span>
            </div>

            <button
              onClick={() => setShowMenu(false)}
              className="text-2xl text-gray-500 hover:text-red-500 transition"
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setShowMenu(false)}
                className={({ isActive }) =>
                  `px-5 py-4 rounded-xl font-medium text-sm transition-all ${
                    isActive
                      ? "bg-[#F0EFFF] text-[#6558F5] border-l-4 border-[#6558F5]"
                      : "text-[#34405E] hover:bg-[#F5F6FF]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {!token && (
            <button
              onClick={() => {
                navigate("/login");
                setShowMenu(false);
              }}
              className="w-full mt-8 bg-gradient-to-r from-[#6558F5] to-[#5145D9] text-white py-3 rounded-full font-medium shadow-lg"
            >
              Create Account
            </button>
          )}

          {token && userData && (
            <div className="mt-8 border-t pt-5">
              <button
                onClick={() => {
                  navigate("/my-profile");
                  setShowMenu(false);
                }}
                className="block py-3 text-sm text-gray-600"
              >
                My Profile
              </button>
              <button
                onClick={() => {
                  navigate("/my-appointments");
                  setShowMenu(false);
                }}
                className="block py-3 text-sm text-gray-600"
              >
                My Appointments
              </button>
              <button
                onClick={() => {
                  logout();
                  setShowMenu(false);
                }}
                className="block py-3 text-sm text-red-500"
              >
                Logout
              </button>
            </div>
          )}

          <div className="absolute bottom-8 left-6 right-6 text-center">
            <p className="text-xs text-gray-400">
              Modern care. Connected to you.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;

