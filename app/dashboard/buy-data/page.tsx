"use client";
import { useState } from "react";
import AppButton from "@/components/common/AppButton";
import Layout from "@/components/layout/Layout";
import { IoWifi, IoCheckmarkCircle } from "react-icons/io5";
import { BiPhone } from "react-icons/bi";
import { FiAlertCircle, FiInfo } from "react-icons/fi";

function BuyDataScreen() {
  const [selectedNetwork, setSelectedNetwork] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const networks = [
    { name: "MTN", value: "mtn", color: "bg-yellow-500", logo: "🟡" },
    { name: "Airtel", value: "airtel", color: "bg-red-500", logo: "🔴" },
    { name: "Glo", value: "glo", color: "bg-green-500", logo: "🟢" },
    { name: "9mobile", value: "9mobile", color: "bg-emerald-600", logo: "🟢" },
  ];

  const dataTypes = [
    { name: "SME Data", value: "sme", discount: "5% off", popular: true },
    {
      name: "Gifting Data",
      value: "gifting",
      discount: "3% off",
      popular: false,
    },
    {
      name: "Corporate Data",
      value: "corporate",
      discount: "2% off",
      popular: false,
    },
  ];

  const dataPlans = [
    { size: "500MB", price: "₦145", validity: "30 days" },
    { size: "1GB", price: "₦290", validity: "30 days" },
    { size: "2GB", price: "₦580", validity: "30 days" },
    { size: "5GB", price: "₦1,450", validity: "30 days" },
    { size: "10GB", price: "₦2,900", validity: "30 days" },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2">Buy Data</h1>
          <p className="text-gray-500 flex items-center gap-2">
            <span>Home</span>
            <span className="text-gray-300">/</span>
            <span className="text-orange">Buy Data</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6">
                <div className="flex items-center gap-3 text-white">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <IoWifi className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Purchase Data Bundle</h2>
                    <p className="text-white/80 text-sm">
                      Fast and instant delivery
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

                {/* Data Type */}
                {selectedNetwork && (
                  <div>
                    <label className="block text-blue-950 font-semibold mb-3">
                      Select Data Type
                    </label>
                    <div className="grid gap-3">
                      {dataTypes.map((type) => (
                        <button
                          key={type.value}
                          onClick={() => setSelectedType(type.value)}
                          className={`relative border-2 rounded-xl p-4 transition-all text-left ${
                            selectedType === type.value
                              ? "border-orange bg-orange/5"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {type.popular && (
                            <span className="absolute top-3 right-3 bg-orange text-white text-xs font-semibold px-2 py-1 rounded-full">
                              Popular
                            </span>
                          )}
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-bold text-blue-950">
                                {type.name}
                              </p>
                              <p className="text-green-600 text-sm font-semibold">
                                {type.discount}
                              </p>
                            </div>
                            {selectedType === type.value && (
                              <IoCheckmarkCircle className="w-6 h-6 text-orange" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Data Plans */}
                {selectedType && (
                  <div>
                    <label className="block text-blue-950 font-semibold mb-3">
                      Choose Plan
                    </label>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {dataPlans.map((plan, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedPlan(plan.size)}
                          className={`border-2 rounded-xl p-4 transition-all text-left ${
                            selectedPlan === plan.size
                              ? "border-orange bg-orange/5 shadow-md"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-bold text-blue-950 text-lg">
                                {plan.size}
                              </p>
                              <p className="text-gray-500 text-xs">
                                {plan.validity}
                              </p>
                            </div>
                            {selectedPlan === plan.size && (
                              <IoCheckmarkCircle className="w-5 h-5 text-orange" />
                            )}
                          </div>
                          <p className="text-orange font-bold text-xl">
                            {plan.price}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Phone Number */}
                {selectedPlan && (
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
                    <p className="text-gray-500 text-sm mt-2 flex items-center gap-2">
                      <FiInfo className="w-4 h-4" />
                      Enter the number to receive data
                    </p>
                  </div>
                )}

                {/* Submit Button */}
                {phoneNumber && (
                  <div className="pt-4">
                    <AppButton title="Purchase Data" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="font-bold text-blue-950 mb-4">Order Summary</h3>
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
                  <span className="text-gray-500">Type:</span>
                  <span className="font-semibold text-blue-950">
                    {selectedType
                      ? dataTypes.find((t) => t.value === selectedType)?.name
                      : "-"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Plan:</span>
                  <span className="font-semibold text-blue-950">
                    {selectedPlan || "-"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Phone:</span>
                  <span className="font-semibold text-blue-950">
                    {phoneNumber || "-"}
                  </span>
                </div>
                <div className="pt-3 mt-3 border-t border-gray-200">
                  <div className="flex justify-between">
                    <span className="font-semibold text-blue-950">Total:</span>
                    <span className="font-bold text-orange text-xl">
                      {selectedPlan
                        ? dataPlans.find((p) => p.size === selectedPlan)?.price
                        : "₦0.00"}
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
                      <span>Data is delivered instantly</span>
                    </li>
                    <li className="flex gap-2">
                      <span>•</span>
                      <span>Works on all compatible devices</span>
                    </li>
                    <li className="flex gap-2">
                      <span>•</span>
                      <span>24/7 customer support available</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Promo Card */}
            <div className="bg-gradient-to-br from-orange to-orange/80 rounded-2xl p-5 text-white">
              <p className="font-bold mb-2">🎉 Special Offer!</p>
              <p className="text-white/90 text-sm">
                Get 5% bonus data on purchases above ₦5,000
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default BuyDataScreen;
