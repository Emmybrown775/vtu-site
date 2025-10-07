"use client";

import { useState } from "react";
import { IconType } from "react-icons";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { SidebarDropdownType } from "@/types/app-types";

interface SideBarLinkProps {
  title: string;
  icon: IconType;
  dropDown?: boolean;
  dropDownItems?: Array<SidebarDropdownType>;
  url?: string;
}

function SideBarLink({
  title,
  icon: Icon,
  dropDown = false,
  dropDownItems,
  url = "/",
}: SideBarLinkProps) {
  const [droppedDown, setDroppedDown] = useState(false);
  const [hidden, setHidden] = useState(true);
  const router = useRouter();

  const toggleMenu = () => {
    if (droppedDown) {
      setDroppedDown(!droppedDown);
    } else {
      setHidden(false);
      setDroppedDown(true);
    }
  };

  return (
    <>
      {!dropDown ? (
        <button
          onClick={() => router.push(url)}
          className="flex w-full hover:bg-blue-900 text-white items-center gap-3 px-5 py-3 rounded-lg transition-all duration-200 group"
        >
          <Icon className="size-5 group-hover:scale-110 transition-transform" />
          <h1 className="text-base font-medium">{title}</h1>
        </button>
      ) : (
        <div className="border-t border-b border-blue-800 my-3 py-2">
          <button
            onClick={toggleMenu}
            className="flex w-full hover:bg-blue-900 text-white justify-between items-center px-5 py-3 rounded-lg transition-all duration-200"
          >
            <div className="flex items-center gap-3">
              <Icon className="size-5" />
              <h1 className="text-base font-medium">{title}</h1>
            </div>
            <div className="transition-transform duration-200">
              {!droppedDown ? (
                <FaChevronDown className="size-4" />
              ) : (
                <FaChevronUp className="size-4" />
              )}
            </div>
          </button>
          {!hidden && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: droppedDown ? 1 : 0,
                height: droppedDown ? "auto" : 0,
              }}
              transition={{ duration: 0.2 }}
              onAnimationComplete={() => {
                if (!droppedDown) {
                  setHidden(true);
                }
              }}
            >
              <ul className="pl-12 pt-2 space-y-1">
                {dropDownItems?.map((text) => (
                  <li key={text.title}>
                    <button
                      onClick={() => router.push(text.url)}
                      className="text-white hover:text-blue-200 py-2 text-sm text-left w-full transition-colors"
                    >
                      • {text.title}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>
      )}
    </>
  );
}

export default SideBarLink;
