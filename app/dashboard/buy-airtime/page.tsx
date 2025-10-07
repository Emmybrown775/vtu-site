"use client";
import { useState } from "react";
import AppButton from "@/components/common/AppButton";
import Layout from "@/components/layout/Layout";
import { BiPhone } from "react-icons/bi";
import { IoCheckmarkCircle } from "react-icons/io5";
import { FiZap, FiAlertCircle } from "react-icons/fi";

function BuyAirtimeScreen() {
  const [selectedNetwork, setSelectedNetwork] = useState("");
  const [amount, setAmount] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const networks = [
    { name: "MTN", value: "mtn", color: "bg-yellow-500", logo: "🟡" },
    { name: "Airtel", value: "airtel", color: "bg-red-500", logo: "🔴" },
    { name: "Glo", value: "glo", color: "bg-green-500", logo: "🟢" },
    { name: "9mobile", value: "9mobile", color: "bg-emerald-600", logo: "🟢" },
  ];

  const quickAmounts = [
    { amount: "100", bonus: "" },
    { amount: "200", bonus: "" },
    { amount: "500", bonus: "+₦25" },
    { amount: "1000", bonus: "+₦50" },
    { amount: "2000", bonus: "+₦100" },
    { amount: "5000", bonus: "+₦250" },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2">Buy Airtime</h1>
          <p className="text-gray-500 flex items-center gap-2">
            <span>Home</span>
            <span className="text-gray-300">/</span>
            <span className="text-orange">Buy Airtime</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-6">
                <div className="flex items-center gap-3 text-white">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <BiPhone className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Top Up Airtime</h2>
                    <p className="text-white/80 text-sm">
                      Instant delivery to any number
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Network Selection */}
                <div>
                  <label className="block text-blue-950 font-semibold mb-3">
                    Select Network
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {networks.map((network) => (
                      <button
                        key={network.value}
                        onClick={() => setSelectedNetwork(network.value)}
                        className={`border-2 rounded-xl p-4 transition-all ${
                          selectedNetwork === network.value
                            ? "border-orange bg-orange/5 shadow-lg"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="text-3xl mb-2">{network.logo}</div>
                        <p className="font-bold text-blue-950 text-sm">
                          {network.name}
                        </p>
                        {selectedNetwork === network.value && (
                          <IoCheckmarkCircle className="w-5 h-5 text-orange mx-auto mt-2" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Input */}
                {selectedNetwork && (
                  <div>
                    <label
                      className="block text-blue-950 font-semibold mb-2"
                      htmlFor="amount"
                    >
                      Enter Amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-lg">
                        ₦
                      </span>
                      <input
                        id="amount"
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="border-2 border-gray-200 pl-10 pr-4 py-3 w-full rounded-xl outline-none focus:border-orange transition-colors text-lg"
                      />
                    </div>
                    <p className="text-gray-500 text-sm mt-2">
                      Minimum: ₦50 • Maximum: ₦50,000
                    </p>
                  </div>
                )}

                {/* Quick Amount Buttons */}
                {selectedNetwork && (
                  <div>
                    <p className="text-sm text-gray-500 mb-3">
                      Quick select amount:
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      {quickAmounts.map((quick) => (
                        <button
                          key={quick.amount}
                          onClick={() => setAmount(quick.amount)}
                          className={`relative border-2 py-3 rounded-xl transition-all font-semibold ${
                            amount === quick.amount
                              ? "border-orange bg-orange text-white"
                              : "border-gray-200 hover:border-orange text-blue-950"
                          }`}
                        >
                          <div>₦{quick.amount}</div>
                          {quick.bonus && (
                            <div
                              className={`text-xs mt-1 ${
                                amount === quick.amount
                                  ? "text-white"
                                  : "text-green-600"
                              }`}
                            >
                              {quick.bonus}
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Phone Number */}
                {amount && (
                  <div>
                    <label
                      className="block text-blue-950 font-semibold mb-2"
                      htmlFor="phone"
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <BiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        id="phone"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="080XXXXXXXX"
                        className="border-2 border-gray-200 pl-12 pr-4 py-3 w-full rounded-xl outline-none focus:border-orange transition-colors"
                      />
                    </div>

                    {/* Self Recharge Option */}
                    <button className="mt-3 text-orange hover:text-orange/80 text-sm font-semibold flex items-center gap-2">
                      <FiZap className="w-4 h-4" />
                      Use my number (07010891180)
                    </button>
                  </div>
                )}

                {/* Submit Button */}
                {phoneNumber && (
                  <div className="pt-4">
                    <AppButton title="Buy Airtime Now" />
                  </div>
                )}
              </div>
            </div>

            {/* Benefits Section */}
            {selectedNetwork && (
              <div className="mt-6 bg-gradient-to-br from-blue-950 to-blue-900 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-4">⚡ Why Buy Here?</h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <div className="text-2xl mb-2">🚀</div>
                    <p className="font-semibold mb-1">Instant Delivery</p>
                    <p className="text-white/70 text-sm">
                      Delivered in seconds
                    </p>
                  </div>
                  <div>
                    <div className="text-2xl mb-2">💰</div>
                    <p className="font-semibold mb-1">Best Rates</p>
                    <p className="text-white/70 text-sm">Get bonus on bulk</p>
                  </div>
                  <div>
                    <div className="text-2xl mb-2">🔒</div>
                    <p className="font-semibold mb-1">100% Secure</p>
                    <p className="text-white/70 text-sm">Safe transactions</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="font-bold text-blue-950 mb-4">Purchase Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Network:</span>
                  <span className="font-semibold text-blue-950">
                    {selectedNetwork
                      ? networks.find((n) => n.value === selectedNetwork)?.name
                      : "-"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Amount:</span>
                  <span className="font-semibold text-blue-950">
                    {amount ? `₦${amount}` : "-"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Phone:</span>
                  <span className="font-semibold text-blue-950">
                    {phoneNumber || "-"}
                  </span>
                </div>

                {/* Bonus Display */}
                {amount && parseInt(amount) >= 500 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-3">
                    <div className="flex items-center gap-2 text-green-700">
                      <FiZap className="w-4 h-4" />
                      <p className="text-sm font-semibold">
                        Bonus: +₦{Math.floor(parseInt(amount) * 0.05)}
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-3 mt-3 border-t border-gray-200">
                  <div className="flex justify-between">
                    <span className="font-semibold text-blue-950">Total:</span>
                    <span className="font-bold text-orange text-xl">
                      {amount ? `₦${amount}` : "₦0.00"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
              <div className="flex gap-3">
                <FiAlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold mb-2">Quick Info</p>
                  <ul className="space-y-2 text-blue-800">
                    <li className="flex gap-2">
                      <span>•</span>
                      <span>Airtime is sent instantly</span>
                    </li>
                    <li className="flex gap-2">
                      <span>•</span>
                      <span>Get bonus on ₦500+</span>
                    </li>
                    <li className="flex gap-2">
                      <span>•</span>
                      <span>Valid for all plans</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default BuyAirtimeScreen;
