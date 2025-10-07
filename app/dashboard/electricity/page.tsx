"use client";

import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AppDropDown from "@/components/common/AppDropDown";
import AppInput from "@/components/common/AppInput";
import AppButton from "@/components/common/AppButton";
import { Options } from "@/types/app-types";
import { GiLightBulb } from "react-icons/gi";
import { IoWalletOutline, IoCheckmarkCircle } from "react-icons/io5";
import { FiArrowRight, FiZap, FiClock, FiShield } from "react-icons/fi";
import { BiError } from "react-icons/bi";

function ElectricityPage() {
  const [selectedDisco, setSelectedDisco] = useState("");
  const [meterNumber, setMeterNumber] = useState("");
  const [amount, setAmount] = useState("");

  const discoOptions: Options[] = [
    { title: "--Select Disco--", value: "" },
    { title: "Ikeja Electric (IKEDC)", value: "ikeja" },
    { title: "Eko Electric (EKEDC)", value: "eko" },
    { title: "Abuja Electric (AEDC)", value: "abuja" },
    { title: "Ibadan Electric (IBEDC)", value: "ibadan" },
    { title: "Enugu Electric (EEDC)", value: "enugu" },
    { title: "Port Harcourt Electric (PHEDC)", value: "portharcourt" },
    { title: "Jos Electric (JED)", value: "jos" },
    { title: "Kaduna Electric (KAEDCO)", value: "kaduna" },
    { title: "Kano Electric (KEDCO)", value: "kano" },
  ];

  const meterTypeOptions: Options[] = [
    { title: "--Select Meter Type--", value: "" },
    { title: "Prepaid Meter", value: "prepaid" },
    { title: "Postpaid Meter", value: "postpaid" },
  ];

  const quickAmounts = [
    { label: "₦1,000", value: 1000 },
    { label: "₦2,000", value: 2000 },
    { label: "₦5,000", value: 5000 },
    { label: "₦10,000", value: 10000 },
  ];

  const features = [
    { icon: FiZap, text: "Instant token delivery", color: "text-yellow-500" },
    { icon: FiClock, text: "24/7 availability", color: "text-blue-500" },
    { icon: FiShield, text: "Secure payment", color: "text-green-500" },
    {
      icon: IoCheckmarkCircle,
      text: "No extra charges",
      color: "text-purple-500",
    },
  ];

  const recentTransactions = [
    {
      disco: "Ikeja Electric",
      amount: "₦5,000",
      date: "2 days ago",
      token: "1234-5678-9012",
    },
    {
      disco: "Eko Electric",
      amount: "₦3,000",
      date: "5 days ago",
      token: "9876-5432-1098",
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2 flex items-center gap-3">
            <GiLightBulb className="text-yellow-500" />
            Electricity Payment
          </h1>
          <p className="text-gray-500 flex items-center gap-2">
            <span>Home</span>
            <span className="text-gray-300">/</span>
            <span className="text-orange">Electricity</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Form Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-400 p-6 text-white">
                <h2 className="text-xl font-bold mb-1">
                  Pay Your Electricity Bill
                </h2>
                <p className="text-white/90 text-sm">
                  Quick and secure payment for all DISCOs
                </p>
              </div>

              {/* Form Body */}
              <div className="p-6 space-y-6">
                <AppDropDown
                  title="Distribution Company (DISCO)"
                  options={discoOptions}
                  onChange={(e) => setSelectedDisco(e.target.value)}
                />

                <div>
                  <AppInput
                    label="Meter Number"
                    name="meterNumber"
                    placeholder="Enter your meter number"
                    value={meterNumber}
                    onChange={(e) => setMeterNumber(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                    <BiError className="text-blue-500" />
                    Enter your 11-digit meter number
                  </p>
                </div>

                <AppDropDown title="Meter Type" options={meterTypeOptions} />

                <div>
                  <AppInput
                    label="Amount"
                    name="amount"
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />

                  {/* Quick Amount Buttons */}
                  <div className="mt-3">
                    <p className="text-sm text-gray-600 mb-2">Quick amounts:</p>
                    <div className="grid grid-cols-4 gap-2">
                      {quickAmounts.map((quick, index) => (
                        <button
                          key={index}
                          onClick={() => setAmount(quick.value.toString())}
                          className="bg-gray-100 hover:bg-orange hover:text-white text-gray-700 font-semibold py-2 px-3 rounded-lg transition-all text-sm"
                        >
                          {quick.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Info Alert */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex gap-3">
                  <GiLightBulb className="text-yellow-500 text-xl flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-yellow-900 font-semibold mb-1">
                      Payment Info
                    </p>
                    <p className="text-sm text-yellow-700">
                      Your token will be sent instantly after successful
                      payment. Keep your meter number handy.
                    </p>
                  </div>
                </div>

                <AppButton title="Proceed to Payment" icon={<FiArrowRight />} />
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 border-b">
                <h3 className="font-bold text-blue-950 flex items-center gap-2">
                  <FiClock className="text-orange" />
                  Recent Electricity Payments
                </h3>
              </div>
              <div className="divide-y">
                {recentTransactions.map((transaction, index) => (
                  <div
                    key={index}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-blue-950">
                        {transaction.disco}
                      </p>
                      <span className="text-orange font-bold">
                        {transaction.amount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <p className="text-gray-500">{transaction.date}</p>
                      <p className="text-gray-400 font-mono">
                        {transaction.token}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Wallet Card */}

            {/* Help Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
              <h3 className="font-bold text-blue-950 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Having issues with your payment? We're here to help 24/7
              </p>
              <button className="text-orange font-semibold text-sm hover:underline">
                Contact Support →
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ElectricityPage;
