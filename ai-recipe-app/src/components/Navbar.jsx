import React from "react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between p-6 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-red-600">AI Recipe Genie 🍳</h1>
      <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;
