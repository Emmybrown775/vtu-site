"use client";
import { FiMenu } from "react-icons/fi";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";

function Header() {
  const [droppedDown, setDroppedDown] = useState(false);
  const [menuHidden, setMenuHidden] = useState(true);
  const router = useRouter();

  const toggleMenu = () => {
    if (droppedDown) {
      setDroppedDown(!droppedDown);
    } else {
      setMenuHidden(false);
      setDroppedDown(true);
    }
  };

  return (
    <>
      {/* Desktop Header */}
      <div className="lg:flex hidden justify-between items-center pt-8 px-24">
        <h1 className="text-2xl font-bold text-blue-950">Hello</h1>
        <div className="flex gap-10 items-center">
          <nav className="flex gap-8 text-base font-medium">
            <a href="#home" className="hover:text-orange transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-orange transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-orange transition-colors">
              Services
            </a>
            <a href="#contact" className="hover:text-orange transition-colors">
              Contact
            </a>
          </nav>
          <div className="flex text-base gap-4">
            <button
              onClick={() => router.push("/login")}
              className="bg-white border-2 border-gray-300 py-2.5 px-8 rounded-full hover:border-orange hover:text-orange transition-all font-medium"
            >
              Login
            </button>
            <button
              onClick={() => router.push("/signup")}
              className="bg-orange text-white py-2.5 px-8 rounded-full hover:opacity-90 active:scale-95 transition-all font-medium shadow-md"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="py-6 px-7 lg:hidden">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-950">Hello</h1>
          <button onClick={toggleMenu} className="p-2" aria-label="Toggle menu">
            {!droppedDown ? (
              <FiMenu className="text-orange size-8" />
            ) : (
              <IoClose className="text-orange size-8" />
            )}
          </button>
        </div>

        {!menuHidden && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: droppedDown ? 1 : 0,
              height: droppedDown ? "auto" : 0,
            }}
            transition={{
              duration: 0.2,
            }}
            onAnimationComplete={() => {
              if (!droppedDown) {
                setMenuHidden(true);
              }
            }}
            className="-mx-7 mt-4 overflow-hidden"
          >
            <a
              href="#home"
              className="block py-4 px-7 text-white bg-blue-950 hover:bg-blue-900 transition-colors font-medium"
            >
              Home
            </a>
            <a
              href="#about"
              className="block py-4 px-7 text-white bg-blue-950 hover:bg-blue-900 transition-colors border-t border-blue-800 font-medium"
            >
              About
            </a>
            <a
              href="#services"
              className="block py-4 px-7 text-white bg-blue-950 hover:bg-blue-900 transition-colors border-t border-blue-800 font-medium"
            >
              Services
            </a>
            <a
              href="#contact"
              className="block py-4 px-7 text-white bg-blue-950 hover:bg-blue-900 transition-colors border-t border-blue-800 font-medium"
            >
              Contact
            </a>
            <div className="flex flex-col sm:flex-row p-7 gap-4 bg-blue-950 border-t border-blue-800">
              <button
                onClick={() => router.push("/login")}
                className="bg-white py-3 px-8 rounded-full hover:bg-gray-100 transition-colors font-medium flex-1"
              >
                Login
              </button>
              <button
                onClick={() => router.push("/signup")}
                className="bg-orange text-white py-3 px-8 rounded-full hover:opacity-90 transition-all font-medium flex-1"
              >
                Sign Up
              </button>
            </div>
          </motion.nav>
        )}
      </div>
    </>
  );
}

export default Header;
