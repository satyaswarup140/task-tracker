// src/components/Navbar.jsx
import vehicleLogo from "../assets/images/vehicle-tracker.png"; // ✅ Correct Vite import

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white fixed top-0 left-0 w-full shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo and Title */}
        <div className="flex items-center gap-2">
          <img
            src={vehicleLogo}
            alt="Vehicle Tracker Logo"
            className="w-10 h-10 object-contain rounded-full shadow-md"
          />
          <h1 className="text-xl md:text-2xl font-bold tracking-wide">
            Vehicle Tracker
          </h1>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li className="hover:text-gray-200 cursor-pointer transition">
            Dashboard
          </li>
          <li className="hover:text-gray-200 cursor-pointer transition">
            About
          </li>
          <li className="hover:text-gray-200 cursor-pointer transition">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}
