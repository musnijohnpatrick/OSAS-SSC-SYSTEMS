import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

import SSClogo from "../assets/ssc-logo.png";
import OSASlogo from "../assets/osas-logo.png";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(false);

  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "bg-blue-600 text-white"
      : "text-gray-700 hover:bg-gray-100";

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
          <Link to="/" className="flex items-center gap-1"   onClick={() => setCurrentPage("home")}>
            <img
              src={SSClogo}
              alt="SSC Logo"
              className="h-10 w-auto"
            />
            <img
              src={OSASlogo}
              alt="OSAS Logo"
              className="h-10 w-auto"
            />
      
      
            <span className="text-4xl font-bold text-blue-700" >
              SSC Portal
            </span>
          </Link>

        {/* Desktop Home*/}
        <div className="hidden md:flex items-center gap-2">
          <Link to="/" className={`px-4 py-2 rounded-lg ${isActive("/")}`} onClick={() => setCurrentPage("home")}>
            Home
          </Link>

          <Link
            to="/announcements"
            className={`px-4 py-2 rounded-lg ${isActive("/announcements")}`}
          >
            Announcements
          </Link>

          {/* About Dropdown */}
          <Dropdown
            label="About"
            open={aboutOpen}
            setOpen={setAboutOpen}
            items={[
              { label: "OSAS", path: "/about" },
              { label: "SSC", path: "/about" },
            ]}
          />

          {/* Reports Dropdown */}
          <Dropdown
            label="Reports"
            open={reportsOpen}
            setOpen={setReportsOpen}
            items={[
              { label: "Disciplinary Report", path: "/reports" },
              { label: "Lost & Found", path: "/reports" },
            ]}
          />

          <Link
            to="/evaluation"
            className={`px-4 py-2 rounded-lg ${isActive("/evaluation")}`}
          >
            Evaluation
          </Link>

          <Link
            to="/login"
            className="ml-4 px-5 py-2 bg-blue-600 text-white rounded-lg"
          >
            Login
          </Link>
        </div>

        {/* Mobile Button */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t">
          <MobileLink to="/" label="Home" setOpen={setMobileOpen} />
          <MobileLink to="/announcements" label="Announcements" setOpen={setMobileOpen} />
          <MobileLink to="/evaluation" label="Evaluation" setOpen={setMobileOpen} />
          <MobileLink to="/login" label="Login" setOpen={setMobileOpen} />
        </div>
      )}
    </nav>
  );
};

const Dropdown = ({ label, open, setOpen, items }) => (
  <div className="relative">
    <button
      onClick={() => setOpen(!open)}
      className="px-4 py-2 flex items-center gap-1 hover:bg-gray-100 rounded-lg"
    >
      {label} <ChevronDown size={16} />
    </button>

    {open && (
      <div className="absolute mt-2 bg-white border rounded-lg shadow w-56">
        {items.map((i) => (
          <Link
            key={i.path}
            to={i.path}
            onClick={() => setOpen(false)}
            className="block px-4 py-2 hover:bg-gray-50"
          >
            {i.label}
          </Link>
        ))}
      </div>
    )}
  </div>
);

const MobileLink = ({ to, label, setOpen }) => (
  <Link
    to={to}
    onClick={() => setOpen(false)}
    className="block px-4 py-3 hover:bg-gray-100"
  >
    {label}
  </Link>
);

export default Navbar;
