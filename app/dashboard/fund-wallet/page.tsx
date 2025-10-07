"use client";
import { ChangeEvent, useState } from "react";
import Layout from "@/components/layout/Layout";
import AppButton from "@/components/common/AppButton";
import {
  IoCopyOutline,
  IoCheckmarkCircle,
  IoWalletOutline,
  IoCardOutline,
  IoSwapHorizontalOutline,
} from "react-icons/io5";
import { FiAlertCircle } from "react-icons/fi";

function FundWallet() {
  const [selectedOption, setSelectedOption] = useState("");
  const [copiedField, setCopiedField] = useState("");
  const [amount, setAmount] = useState("");

  const handleOptionChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    setSelectedOption(value);
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(""), 2000);
  };

  const accountDetails = [
    { label: "Bank Name", value: "Fidelity Bank", field: "bank" },
    { label: "Account Name", value: "Elumeze Emmanuel", field: "name" },
    { label: "Account Number", value: "673698838", field: "number" },
  ];

  const fundingMethods = [
    {
      value: "transfer",
      title: "Bank Transfer",
      description: "Free • Instant",
      icon: IoSwapHorizontalOutline,
      color: "bg-blue-500",
      recommended: true,
    },
    {
      value: "card",
      title: "ATM Card",
      description: "1.5% fee • Instant",
      icon: IoCardOutline,
      color: "bg-green-500",
      recommended: false,
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2">Fund Wallet</h1>
          <p className="text-gray-500 flex items-center gap-2">
            <span>Home</span>
            <span className="text-gray-300">/</span>
            <span className="text-orange">Fund Wallet</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-orange to-orange/80 p-6">
                <div className="flex items-center gap-3 text-white">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <IoWalletOutline className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Add Money to Wallet</h2>
                    <p className="text-white/80 text-sm">
                      Choose your preferred funding method
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Method Selection */}
                {!selectedOption && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-blue-950">
                      Select Payment Method
                    </h3>
                    <div className="grid gap-4">
                      {fundingMethods.map((method) => (
                        <button
                          key={method.value}
                          onClick={() => setSelectedOption(method.value)}
                          className="relative border-2 border-gray-200 rounded-xl p-5 hover:border-orange hover:shadow-lg transition-all group text-left"
                        >
                          {method.recommended && (
                            <span className="absolute top-3 right-3 bg-orange text-white text-xs font-semibold px-3 py-1 rounded-full">
                              Recommended
                            </span>
                          )}
                          <div className="flex items-center gap-4">
                            <div
                              className={`${method.color} bg-opacity-10 p-4 rounded-xl group-hover:scale-110 transition-transform`}
                            >
                              <method.icon
                                className={`w-7 h-7 ${method.color.replace("bg-", "text-")}`}
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-bold text-blue-950 text-lg mb-1 group-hover:text-orange transition-colors">
                                {method.title}
                              </h4>
                              <p className="text-gray-500 text-sm">
                                {method.description}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Card Payment Form */}
                {selectedOption === "card" && (
                  <div className="space-y-6">
                    <button
                      onClick={() => setSelectedOption("")}
                      className="text-orange hover:text-orange/80 font-semibold text-sm flex items-center gap-2"
                    >
                      ← Change Method
                    </button>

                    <div>
                      <label
                        className="block text-blue-950 font-semibold mb-2"
                        htmlFor="amount"
                      >
                        Amount
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                          ₦
                        </span>
                        <input
                          className="border-2 border-gray-200 pl-10 pr-4 py-3 w-full rounded-xl outline-none focus:border-orange transition-colors"
                          id="amount"
                          name="amount"
                          placeholder="0.00"
                          type="number"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                        />
                      </div>
                      <p className="text-gray-500 text-sm mt-2">
                        Gateway fee: ₦
                        {amount
                          ? (parseFloat(amount) * 0.015).toFixed(2)
                          : "0.00"}{" "}
                        (1.5%)
                      </p>
                    </div>

                    {/* Quick Amount Buttons */}
                    <div>
                      <p className="text-sm text-gray-500 mb-3">
                        Quick select:
                      </p>
                      <div className="grid grid-cols-4 gap-3">
                        {["1000", "2000", "5000", "10000"].map(
                          (quickAmount) => (
                            <button
                              key={quickAmount}
                              onClick={() => setAmount(quickAmount)}
                              className="border-2 border-gray-200 py-2 rounded-lg hover:border-orange hover:bg-orange hover:text-white transition-all font-semibold"
                            >
                              ₦{quickAmount}
                            </button>
                          ),
                        )}
                      </div>
                    </div>

                    <AppButton title="Proceed to Payment" />
                  </div>
                )}

                {/* Bank Transfer Details */}
                {selectedOption === "transfer" && (
                  <div className="space-y-6">
                    <button
                      onClick={() => setSelectedOption("")}
                      className="text-orange hover:text-orange/80 font-semibold text-sm flex items-center gap-2"
                    >
                      ← Change Method
                    </button>

                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
                      <FiAlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-blue-900">
                        <p className="font-semibold mb-1">
                          Transfer Instructions
                        </p>
                        <p>
                          Your wallet will be funded automatically once payment
                          is confirmed. Gateway charges of 1.7% apply.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {accountDetails.map((detail) => (
                        <div key={detail.field}>
                          <label className="block text-gray-500 text-sm font-medium mb-2">
                            {detail.label}
                          </label>
                          <div className="relative">
                            <input
                              className="border-2 border-gray-200 bg-gray-50 px-4 py-3 pr-12 w-full rounded-xl outline-none font-semibold text-blue-950"
                              value={detail.value}
                              readOnly={true}
                            />
                            <button
                              onClick={() =>
                                copyToClipboard(detail.value, detail.field)
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-orange hover:text-orange/80 transition-colors"
                            >
                              {copiedField === detail.field ? (
                                <IoCheckmarkCircle className="w-5 h-5 text-green-500" />
                              ) : (
                                <IoCopyOutline className="w-5 h-5" />
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <IoCheckmarkCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-green-900">
                          <p className="font-semibold">Instant Confirmation</p>
                          <p className="text-green-700">
                            Transfer will be confirmed within seconds of payment
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Balance Card */}
            <div className="bg-gradient-to-br from-blue-950 to-blue-900 rounded-2xl p-6 text-white">
              <p className="text-white/70 text-sm mb-2">Current Balance</p>
              <h3 className="text-3xl font-bold mb-4">₦0.00</h3>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-3">
                <p className="text-white/70 text-xs mb-1">After funding</p>
                <p className="text-white font-semibold">
                  ₦
                  {amount && selectedOption === "card"
                    ? (parseFloat(amount) - parseFloat(amount) * 0.015).toFixed(
                        2,
                      )
                    : amount && selectedOption === "transfer"
                      ? (
                          parseFloat(amount) -
                          parseFloat(amount) * 0.017
                        ).toFixed(2)
                      : "0.00"}
                </p>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h4 className="font-bold text-blue-950 mb-4">💡 Quick Tips</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-2">
                  <span className="text-orange mt-0.5">•</span>
                  <span>Bank transfer is free and instant</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange mt-0.5">•</span>
                  <span>Minimum funding amount is ₦100</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange mt-0.5">•</span>
                  <span>Your wallet is protected and secure</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default FundWallet;
