import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between">
      <div className="bg-black leading-5 text-white uppercase tracking-[2px] text-m w-fit px-4 py-3 rounded-4xl">
        <span>target audience</span>
      </div>
      <span className="text-lg tracking-[4px] uppercase font-mono">
        Digital banking platform
      </span>
    </div>
  );
};

export default Navbar;
