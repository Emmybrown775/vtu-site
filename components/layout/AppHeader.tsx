"use client";

import { FiBell } from "react-icons/fi";
import { IoPersonCircle } from "react-icons/io5";
import { RiCloseLine, RiMenuLine } from "react-icons/ri";
import { useSidebar } from "../hooks/useSidebar";

function AppHeader() {
  const { setIsOpen, isOpen, setIsHidden } = useSidebar();

  const toggleMenu = () => {
    if (isOpen) {
      setIsOpen(!isOpen);
    } else {
      setIsHidden(false);
      setIsOpen(true);
    }
  };

  return (
    <div className="fixed shadow-md z-50 bg-white w-full flex justify-between items-center px-6 py-4 border-b border-gray-200">
      <button
        onClick={toggleMenu}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        {!isOpen ? (
          <RiMenuLine className="size-6 text-blue-950" />
        ) : (
          <RiCloseLine className="size-6 text-blue-950" />
        )}
      </button>
      <div className="flex gap-4">
        <button
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
          aria-label="Notifications"
        >
          <FiBell className="size-6 text-blue-950" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Profile"
        >
          <IoPersonCircle className="size-6 text-blue-950" />
        </button>
      </div>
    </div>
  );
}

export default AppHeader;
