
import React, { useState, useEffect, useRef } from "react";
import { Menu, User, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";

const Topbar = ({ onMenuToggle }) => {
  const [showProfile, setShowProfile] = useState(false);
  const [fullName, setFullName] = useState("");
  const dropdownRef = useRef(null);

  // Get session data
  const session = JSON.parse(sessionStorage.getItem("user"));
  const clientId = session?.user_id;
  const userType = session?.userType || "client";

  useEffect(() => {
    if (clientId) {
      fetch("https://lawoctor.vercel.app/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: clientId,
          user_type: userType,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data?.data?.Full_Name) {
            setFullName(data.data.Full_Name);
          }
        })
        .catch((err) => console.error("Error fetching profile:", err));
    }
  }, [clientId, userType]);

  const navItems = [
    { name: "Home", path: "/home" },
    { name: "About us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Practice Areas", path: "/practice-areas" },
    { name: "Q/A", path: "/qa" },
    { name: "Contact us", path: "/contact" },
  ];

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on scroll
  useEffect(() => {
  const handleScroll = () => {
    if (showProfile) setShowProfile(false);
  };

  window.addEventListener("scroll", handleScroll, {
    passive: true,
    capture: true,
  });

  return () =>
    window.removeEventListener("scroll", handleScroll, { capture: true });
}, [showProfile]);


  return (
    <nav className="bg-[#144D94] text-white w-full fixed top-0 left-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-2">
        {/* Left - Menu Button */}
        <button
          onClick={onMenuToggle}
          className="text-white flex items-center gap-2 md:gap-3 hover:text-yellow-400 transition-colors"
        >
          {/* <Menu size={26} /> */}
          {/* <span className="font-semibold text-2xl hidden md:inline">MKR Project</span> */}
          <span className="font-semibold text-2xl">MKR Project</span>
        </button>

        {/* Right - Nav + Profile */}
        <div className="flex items-center space-x-6">
          {/* Nav Links */}
          <ul className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `transition-colors duration-200 hover:text-yellow-400 ${
                      isActive ? "text-yellow-400 font-medium" : ""
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Profile Section */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition"
            >
              <User size={20} />
              <span className="hidden md:inline font-medium">
                {fullName || "Loading..."}
              </span>
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-40 bg-white text-gray-700 rounded-lg shadow-lg overflow-hidden z-50">
                <NavLink
                  to="/profile"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setShowProfile(false)}
                >
                  Edit Profile
                </NavLink>
                <NavLink
                  to="/settings"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setShowProfile(false)}
                >
                  Settings
                </NavLink>
                <NavLink
                  to="/"
                  className="w-full text-left px-4 py-2 flex items-center gap-2 hover:bg-gray-100 text-red-600"
                  onClick={() => setShowProfile(false)}
                >
                  <LogOut size={16} /> <span>Logout</span>
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Topbar;

