"use client";

import Layout from "@/components/layout/Layout";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiEdit2,
  FiCamera,
  FiArrowRight,
} from "react-icons/fi";
import {
  IoShieldCheckmarkOutline,
  IoKeyOutline,
  IoWalletOutline,
} from "react-icons/io5";
import { useState } from "react";

function Profile() {
  const [activeTab, setActiveTab] = useState("overview");

  const profileData = [
    { label: "Full Name", value: "Emmanuel Elumeze", icon: FiUser },
    { label: "Email", value: "elumezeemma@gmail.com", icon: FiMail },
    { label: "Username", value: "emmybrown775", icon: FiUser },
    { label: "Phone Number", value: "07010891180", icon: FiPhone },
  ];

  const accountStats = [
    { label: "Total Transactions", value: "128", color: "bg-blue-500" },
    { label: "Account Status", value: "Verified", color: "bg-green-500" },
    { label: "Member Since", value: "Jan 2024", color: "bg-purple-500" },
  ];

  const quickActions = [
    {
      title: "Change Password",
      description: "Update your password",
      icon: IoKeyOutline,
      color: "bg-orange",
    },
    {
      title: "Security Settings",
      description: "Manage your security",
      icon: IoShieldCheckmarkOutline,
      color: "bg-blue-600",
    },
    {
      title: "Wallet Settings",
      description: "Configure your wallet",
      icon: IoWalletOutline,
      color: "bg-green-600",
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2">Profile</h1>
          <p className="text-gray-500 flex items-center gap-2">
            <span>Home</span>
            <span className="text-gray-300">/</span>
            <span>Users</span>
            <span className="text-gray-300">/</span>
            <span className="text-orange">Profile</span>
          </p>
        </div>

        {/* Profile Header Card */}
        <div className="bg-gradient-to-br from-orange via-orange/90 to-orange/80 rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
            </div>

            <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Avatar */}
              <div className="relative group">
                <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                  EE
                </div>
                <button className="absolute bottom-0 right-0 bg-white text-orange p-2 rounded-lg shadow-lg hover:bg-blue-50 transition-all opacity-0 group-hover:opacity-100">
                  <FiCamera className="w-4 h-4" />
                </button>
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-white mb-2">
                  Emmanuel Elumeze
                </h2>
                <p className="text-white/80 mb-4">@emmybrown775</p>
                <div className="flex flex-wrap gap-2">
                  {accountStats.map((stat, index) => (
                    <div
                      key={index}
                      className="bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-lg"
                    >
                      <p className="text-white/70 text-xs mb-1">{stat.label}</p>
                      <p className="text-white font-semibold">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Edit Button */}
              <button className="bg-white text-orange px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl group">
                <FiEdit2 className="w-5 h-5" />
                Edit Profile
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex gap-8 px-6">
              <button
                onClick={() => setActiveTab("overview")}
                className={`py-4 font-semibold transition-all relative ${
                  activeTab === "overview"
                    ? "text-orange"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Overview
                {activeTab === "overview" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab("activity")}
                className={`py-4 font-semibold transition-all relative ${
                  activeTab === "activity"
                    ? "text-orange"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Activity
                {activeTab === "activity" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange"></div>
                )}
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Profile Details */}
                <div>
                  <h3 className="text-xl font-bold text-blue-950 mb-6">
                    Profile Details
                  </h3>
                  <div className="grid gap-4">
                    {profileData.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all group"
                      >
                        <div className="bg-orange/10 p-3 rounded-xl group-hover:bg-orange group-hover:text-white transition-all">
                          <item.icon className="w-5 h-5 text-orange group-hover:text-white" />
                        </div>
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2">
                          <p className="text-gray-500 font-medium">
                            {item.label}
                          </p>
                          <p className="text-blue-950 font-semibold">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div>
                  <h3 className="text-xl font-bold text-blue-950 mb-6">
                    Quick Actions
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {quickActions.map((action, index) => (
                      <button
                        key={index}
                        className="bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-orange hover:shadow-lg transition-all group text-left"
                      >
                        <div
                          className={`${action.color} bg-opacity-10 p-3 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform`}
                        >
                          <action.icon
                            className={`w-6 h-6 ${action.color.replace("bg-", "text-")}`}
                          />
                        </div>
                        <h4 className="font-bold text-blue-950 mb-1 group-hover:text-orange transition-colors">
                          {action.title}
                        </h4>
                        <p className="text-gray-500 text-sm">
                          {action.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "activity" && (
              <div className="text-center py-12">
                <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiUser className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-500 font-semibold mb-2">
                  Activity Coming Soon
                </p>
                <p className="text-gray-400 text-sm">
                  Your activity history will be displayed here
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-gradient-to-br from-blue-950 to-blue-900 rounded-2xl p-8 text-white">
          <div className="flex items-start gap-4">
            <div className="bg-orange/20 p-3 rounded-xl">
              <IoShieldCheckmarkOutline className="w-6 h-6 text-orange" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">
                🔒 Keep Your Account Safe
              </h3>
              <p className="text-blue-100 mb-4">
                Enable two-factor authentication to add an extra layer of
                security to your account.
              </p>
              <button className="bg-orange text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-orange/90 transition-all inline-flex items-center gap-2">
                Enable 2FA
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Profile;
