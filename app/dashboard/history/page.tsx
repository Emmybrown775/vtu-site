"use client";

import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AppDropDown from "@/components/common/AppDropDown";
import { Options } from "@/types/app-types";
import {
  FiActivity,
  FiSearch,
  FiFilter,
  FiDownload,
  FiChevronLeft,
  FiChevronRight,
  FiCheckCircle,
  FiXCircle,
  FiClock,
} from "react-icons/fi";
import { IoWifi } from "react-icons/io5";
import { BiPhone } from "react-icons/bi";
import { GiLightBulb } from "react-icons/gi";
import { BiTv } from "react-icons/bi";
import { FaGraduationCap } from "react-icons/fa6";

function History() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [entriesPerPage, setEntriesPerPage] = useState("10");
  const [searchQuery, setSearchQuery] = useState("");

  const filterOptions: Options[] = [
    { title: "All Transactions", value: "all" },
    { title: "Data History", value: "data" },
    { title: "Airtime History", value: "airtime" },
    { title: "Exam Pin History", value: "exam" },
    { title: "TV Subscription History", value: "tv" },
    { title: "Electricity History", value: "bill" },
    { title: "Wallet Funding History", value: "fund" },
  ];

  // Sample data - replace with actual data
  const sampleTransactions = [
    {
      id: "TXN001234567",
      type: "data",
      icon: IoWifi,
      recipient: "08012345678",
      network: "MTN",
      amount: "₦1,500",
      status: "success",
      date: "Oct 6, 2025 14:30",
    },
    {
      id: "TXN001234566",
      type: "airtime",
      icon: BiPhone,
      recipient: "08098765432",
      network: "Airtel",
      amount: "₦500",
      status: "success",
      date: "Oct 6, 2025 11:20",
    },
    {
      id: "TXN001234565",
      type: "bill",
      icon: GiLightBulb,
      recipient: "45678901234",
      network: "IKEDC",
      amount: "₦5,000",
      status: "pending",
      date: "Oct 5, 2025 18:45",
    },
    {
      id: "TXN001234564",
      type: "tv",
      icon: BiTv,
      recipient: "1234567890",
      network: "DStv",
      amount: "₦8,000",
      status: "failed",
      date: "Oct 4, 2025 09:15",
    },
  ];

  const getStatusBadge = (status: string) => {
    const configs = {
      success: {
        bg: "bg-green-100",
        text: "text-green-700",
        icon: FiCheckCircle,
        label: "Success",
      },
      pending: {
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        icon: FiClock,
        label: "Pending",
      },
      failed: {
        bg: "bg-red-100",
        text: "text-red-700",
        icon: FiXCircle,
        label: "Failed",
      },
    };

    const config = configs[status] || configs.pending;
    const Icon = config.icon;

    return (
      <span
        className={`${config.bg} ${config.text} px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1`}
      >
        <Icon className="text-sm" />
        {config.label}
      </span>
    );
  };

  const stats = [
    { label: "Total Transactions", value: "128", color: "text-blue-600" },
    { label: "Successful", value: "122", color: "text-green-600" },
    { label: "Pending", value: "3", color: "text-yellow-600" },
    { label: "Failed", value: "3", color: "text-red-600" },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-950 mb-2 flex items-center gap-3">
              <FiActivity className="text-orange" />
              Transaction History
            </h1>
            <p className="text-gray-500 flex items-center gap-2">
              <span>Home</span>
              <span className="text-gray-300">/</span>
              <span className="text-orange">History</span>
            </p>
          </div>

          <button className="bg-orange hover:bg-orange/90 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg">
            <FiDownload />
            Export Report
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <p className="text-gray-500 text-sm mb-2">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Filters Section */}
          <div className="p-6 border-b bg-gray-50">
            <div className="grid lg:grid-cols-3 gap-4">
              {/* Transaction Type Filter */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <FiFilter className="text-orange" />
                  Filter by Type
                </label>
                <AppDropDown
                  title=""
                  options={filterOptions}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                />
              </div>

              {/* Entries Per Page */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Show Entries
                </label>
                <select
                  value={entriesPerPage}
                  onChange={(e) => setEntriesPerPage(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent transition-all"
                >
                  <option value="10">10 entries</option>
                  <option value="25">25 entries</option>
                  <option value="50">50 entries</option>
                  <option value="100">100 entries</option>
                </select>
              </div>

              {/* Search */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <FiSearch className="text-orange" />
                  Search
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Transaction ID, Phone..."
                    className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent transition-all"
                  />
                  <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Table Section */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-blue-950 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Transaction ID
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Recipient
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Network
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Date/Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sampleTransactions.length > 0 ? (
                  sampleTransactions.map((transaction, index) => {
                    const Icon = transaction.icon;
                    return (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="bg-orange/10 p-2 rounded-lg inline-flex">
                            <Icon className="text-orange text-xl" />
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-mono text-sm text-gray-600">
                            {transaction.id}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-semibold text-blue-950">
                            {transaction.recipient}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                            {transaction.network}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-blue-950">
                            {transaction.amount}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(transaction.status)}
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-600">
                            {transaction.date}
                          </p>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center">
                          <FiActivity className="text-4xl text-gray-400" />
                        </div>
                        <div>
                          <p className="text-gray-500 font-semibold mb-1">
                            No transactions found
                          </p>
                          <p className="text-gray-400 text-sm">
                            Your transaction history will appear here
                          </p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Section */}
          <div className="p-6 border-t bg-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold">1</span> to{" "}
              <span className="font-semibold">4</span> of{" "}
              <span className="font-semibold">4</span> entries
            </p>

            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all flex items-center gap-2 text-gray-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed">
                <FiChevronLeft />
                Previous
              </button>
              <button className="px-4 py-2 bg-orange text-white rounded-lg hover:bg-orange/90 transition-all font-semibold">
                1
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all text-gray-700 font-semibold">
                2
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all text-gray-700 font-semibold">
                3
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all flex items-center gap-2 text-gray-700 font-semibold">
                Next
                <FiChevronRight />
              </button>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-gradient-to-br from-blue-950 to-blue-900 rounded-2xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-2">
                Need help with a transaction?
              </h3>
              <p className="text-blue-100">
                Our support team is available 24/7 to assist you
              </p>
            </div>
            <button className="bg-orange hover:bg-orange/90 text-white px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default History;
