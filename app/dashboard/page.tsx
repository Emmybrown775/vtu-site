"use client";
import Layout from "../../components/layout/Layout";
import { IoWalletOutline, IoWifi, IoTrendingUp } from "react-icons/io5";
import { BiPhone, BiTv } from "react-icons/bi";
import { GiLightBulb } from "react-icons/gi";
import { FaGraduationCap, FaArrowUp, FaArrowDown } from "react-icons/fa6";
import { FiArrowRight, FiTrendingUp, FiActivity } from "react-icons/fi";
import { useRouter } from "next/navigation";

function Dashboard() {
  const router = useRouter();

  const services = [
    {
      title: "Buy Data",
      subs: "All Networks",
      icon: IoWifi,
      url: "/data",
      color: "bg-blue-500",
    },
    {
      title: "Buy Airtime",
      subs: "Instant Top-up",
      icon: BiPhone,
      url: "/airtime",
      color: "bg-green-500",
    },
    {
      title: "TV Subscription",
      subs: "DStv, GOtv, Startimes",
      icon: BiTv,
      url: "/tv-subs",
      color: "bg-purple-500",
    },
    {
      title: "Electricity",
      subs: "Bill Payment",
      icon: GiLightBulb,
      url: "/electricity",
      color: "bg-yellow-500",
    },
    {
      title: "Exam Pin",
      subs: "WAEC, NECO",
      icon: FaGraduationCap,
      url: "/exam-pin",
      color: "bg-orange-500",
    },
  ];

  const recentTransactions = [
    {
      type: "Data Purchase",
      amount: "₦1,500",
      date: "Today, 2:30 PM",
      status: "success",
      icon: IoWifi,
    },
    {
      type: "Airtime",
      amount: "₦500",
      date: "Today, 11:20 AM",
      status: "success",
      icon: BiPhone,
    },
    {
      type: "Electricity",
      amount: "₦5,000",
      date: "Yesterday",
      status: "success",
      icon: GiLightBulb,
    },
  ];

  const stats = [
    {
      label: "Total Spent",
      value: "₦45,250",
      change: "+12%",
      icon: FaArrowUp,
      positive: true,
    },
    {
      label: "Transactions",
      value: "128",
      change: "+8",
      icon: FiActivity,
      positive: true,
    },
    {
      label: "This Month",
      value: "₦12,500",
      change: "-5%",
      icon: FaArrowDown,
      positive: false,
    },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2">
            Welcome Back! 👋
          </h1>
          <p className="text-gray-500 flex items-center gap-2">
            <span>Dashboard</span>
            <span className="text-gray-300">/</span>
            <span className="text-orange">Overview</span>
          </p>
        </div>

        {/* Wallet Card - Enhanced */}
        <div className="bg-gradient-to-br from-orange via-orange/90 to-orange/80 rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-24 -translate-x-24"></div>
            </div>

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-start gap-6">
                <div className="bg-white/20 backdrop-blur-sm flex items-center justify-center size-20 rounded-2xl shadow-lg">
                  <IoWalletOutline className="size-10 text-white" />
                </div>
                <div>
                  <p className="text-white/80 text-sm font-medium mb-2">
                    Available Balance
                  </p>
                  <h2 className="text-5xl font-bold text-white mb-4">₦0.00</h2>
                  <p className="text-white/70 text-sm flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Wallet Active
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => router.push("/fund-wallet")}
                  className="bg-white text-orange px-8 py-3.5 rounded-xl font-semibold hover:bg-blue-50 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl group"
                >
                  <IoWalletOutline className="size-5" />
                  Fund Wallet
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => router.push("/transaction-history")}
                  className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/20 px-8 py-3.5 rounded-xl font-semibold hover:bg-white/20 transition-all"
                >
                  History
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats Bar */}
          <div className="bg-white/10 backdrop-blur-sm border-t border-white/20 px-8 py-4">
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <p className="text-white/70 text-xs mb-1">{stat.label}</p>
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <p className="text-white font-bold text-lg">{stat.value}</p>
                    <span
                      className={`text-xs flex items-center gap-1 ${stat.positive ? "text-green-300" : "text-red-300"}`}
                    >
                      <stat.icon className="size-3" />
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services Section - Enhanced */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-blue-950">
                Quick Services
              </h2>
              <p className="text-gray-500 text-sm">
                Select a service to get started
              </p>
            </div>
            <button className="text-orange hover:text-orange/80 font-semibold text-sm flex items-center gap-1">
              View All
              <FiArrowRight />
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <button
                key={index}
                onClick={() => router.push(service.url)}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group text-left"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`${service.color} bg-opacity-10 p-4 rounded-xl group-hover:scale-110 transition-transform`}
                  >
                    <service.icon
                      className={`size-8 ${service.color.replace("bg-", "text-")}`}
                    />
                  </div>
                  <div className="bg-gray-100 group-hover:bg-orange group-hover:text-white text-gray-400 p-2 rounded-lg transition-colors">
                    <FiArrowRight className="size-5" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-1 group-hover:text-orange transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm">{service.subs}</p>

                {/* Quick Action Badge */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className="text-xs font-semibold text-gray-400 group-hover:text-orange transition-colors">
                    Quick Access →
                  </span>
                </div>
              </button>
            ))}

            {/* Add More Service Card */}
            <button className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border-2 border-dashed border-gray-300 hover:border-orange hover:from-orange/5 hover:to-orange/10 transition-all duration-300 group flex flex-col items-center justify-center text-center min-h-[200px]">
              <div className="bg-white p-4 rounded-full mb-4 group-hover:bg-orange/10 transition-colors">
                <FiTrendingUp className="size-8 text-gray-400 group-hover:text-orange transition-colors" />
              </div>
              <p className="text-gray-500 font-semibold group-hover:text-orange transition-colors">
                More Services
              </p>
              <p className="text-gray-400 text-sm mt-1">Coming Soon</p>
            </button>
          </div>
        </div>

        {/* Recent Transactions Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-blue-950">
                Recent Activity
              </h2>
              <p className="text-gray-500 text-sm">Your latest transactions</p>
            </div>
            <button
              onClick={() => router.push("/transaction-history")}
              className="text-orange hover:text-orange/80 font-semibold text-sm flex items-center gap-1"
            >
              View All
              <FiArrowRight />
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            {recentTransactions.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {recentTransactions.map((transaction, index) => (
                  <div
                    key={index}
                    className="p-6 hover:bg-gray-50 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-green-100 p-3 rounded-xl group-hover:scale-110 transition-transform">
                          <transaction.icon className="size-6 text-green-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-blue-950 mb-1">
                            {transaction.type}
                          </p>
                          <p className="text-sm text-gray-500">
                            {transaction.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-blue-950 text-lg mb-1">
                          {transaction.amount}
                        </p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                          Success
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiActivity className="size-10 text-gray-400" />
                </div>
                <p className="text-gray-500 font-semibold mb-2">
                  No transactions yet
                </p>
                <p className="text-gray-400 text-sm mb-6">
                  Start using our services to see your activity here
                </p>
                <button
                  onClick={() => router.push("/data")}
                  className="bg-orange text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-orange/90 transition-all inline-flex items-center gap-2"
                >
                  Get Started
                  <FiArrowRight />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Quick Tips Card */}
        <div className="bg-gradient-to-br from-blue-950 to-blue-900 rounded-2xl p-8 text-white">
          <div className="flex items-start gap-4">
            <div className="bg-orange/20 p-3 rounded-xl">
              <FiTrendingUp className="size-6 text-orange" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">💡 Quick Tip</h3>
              <p className="text-blue-100 mb-4">
                Fund your wallet now and enjoy up to 5% bonus on your first
                deposit! Limited time offer.
              </p>
              <button
                onClick={() => router.push("/fund-wallet")}
                className="bg-orange text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-orange/90 transition-all inline-flex items-center gap-2"
              >
                Claim Bonus
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
