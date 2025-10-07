"use client";

import { RxDashboard } from "react-icons/rx";
import SideBarLink from "../common/SideBarLink";
import {
  IoHelp,
  IoPersonOutline,
  IoWalletOutline,
  IoWifi,
} from "react-icons/io5";
import { BiPhone, BiTv } from "react-icons/bi";
import { FaGraduationCap } from "react-icons/fa6";
import { GiLightBulb } from "react-icons/gi";
import { AiOutlineHistory } from "react-icons/ai";
import { CiSettings } from "react-icons/ci";
import { FiLogOut } from "react-icons/fi";
import { useSidebar } from "../hooks/useSidebar";
import { motion } from "motion/react";
import { SidebarDropdownType } from "@/types/app-types";

function AppSideBar() {
  const { isOpen, isHidden, setIsHidden } = useSidebar();
  const settingsDropDown: Array<SidebarDropdownType> = [
    { title: "Change Password", url: "/settings/change-password" },
    { title: "Change Transaction Pin", url: "/settings/change-pin" },
  ];

  return (
    <>
      {!isHidden && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            x: isOpen ? 0 : -20,
          }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
          onAnimationComplete={() => {
            if (!isOpen) {
              setIsHidden(true);
            }
          }}
          className="fixed top-0 mt-16 pb-20 z-40 custom-scrollbar overflow-y-auto bg-blue-950 h-screen lg:w-[280px] w-[80%] shadow-2xl"
        >
          <div className="px-4 z-50 py-6 space-y-1">
            <SideBarLink
              title="Dashboard"
              url="/dashboard"
              icon={RxDashboard}
            />
            <SideBarLink
              title="Profile"
              url="/dashboard/profile"
              icon={IoPersonOutline}
            />
            <SideBarLink
              title="Fund Wallet"
              url="/dashboard/fund-wallet"
              icon={IoWalletOutline}
            />

            <h3 className="px-5 pt-6 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Transactions
            </h3>

            <SideBarLink
              url="/dashboard/buy-data"
              title="Buy Data"
              icon={IoWifi}
            />
            <SideBarLink
              url="/dashboard/buy-airtime"
              title="Buy Airtime"
              icon={BiPhone}
            />
            <SideBarLink
              url="/dashboard/tv"
              title="TV Subscription"
              icon={BiTv}
            />
            <SideBarLink
              url="/dashboard/exam-pin"
              title="Exam Pin"
              icon={FaGraduationCap}
            />
            <SideBarLink
              title="Electricity"
              url="/dashboard/electricity"
              icon={GiLightBulb}
            />
            <SideBarLink
              title="History"
              url="/dashboard/history"
              icon={AiOutlineHistory}
            />

            <SideBarLink
              title="Settings"
              icon={CiSettings}
              dropDown={true}
              dropDownItems={settingsDropDown}
            />

            <div className="pt-4 border-t border-blue-800 mt-4">
              <SideBarLink
                url="/settings/help-desk"
                title="Help Desk"
                icon={IoHelp}
              />
              <SideBarLink title="Log Out" icon={FiLogOut} />
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}

export default AppSideBar;
