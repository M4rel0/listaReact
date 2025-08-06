import React from "react";

const Navbar = () => {
  return (
    <div>
      <nav className="flex space-x-4">
        <a href="#" className="text-black-500 hover:underline">
          Home
        </a>
        <a href="#" className="text-black-500 hover:underline">
          Sobre
        </a>
      </nav>
    </div>
  );
};

export default Navbar;
