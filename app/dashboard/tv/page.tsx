"use client";
import { useState } from "react";
import AppButton from "@/components/common/AppButton";
import Layout from "@/components/layout/Layout";
import { BiTv } from "react-icons/bi";
import { IoCheckmarkCircle, IoSearchOutline } from "react-icons/io5";
import { FiAlertCircle, FiInfo } from "react-icons/fi";

function TVSubscriptionPage() {
  const [selectedProvider, setSelectedProvider] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");
  const [smartCardNumber, setSmartCardNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const tvProviders = [
    {
      name: "DStv",
      value: "dstv",
      logo: "📺",
      color: "bg-blue-600",
      description: "Premium satellite TV",
    },
    {
      name: "GOtv",
      value: "gotv",
      logo: "📡",
      color: "bg-orange-500",
      description: "Affordable digital TV",
    },
    {
      name: "Startimes",
      value: "startimes",
      logo: "🎬",
      color: "bg-red-500",
      description: "Entertainment TV",
    },
  ];

  const dstvPlans = [
    {
      name: "DStv Padi",
      price: "₦2,500",
      duration: "1 Month",
      channels: "40+",
    },
    {
      name: "DStv Yanga",
      price: "₦3,500",
      duration: "1 Month",
      channels: "60+",
    },
    {
      name: "DStv Confam",
      price: "₦6,200",
      duration: "1 Month",
      channels: "90+",
    },
    {
      name: "DStv Compact",
      price: "₦10,500",
      duration: "1 Month",
      channels: "120+",
    },
    {
      name: "DStv Premium",
      price: "₦24,500",
      duration: "1 Month",
      channels: "160+",
      popular: true,
    },
  ];

  const gotvPlans = [
    {
      name: "GOtv Smallie",
      price: "₦1,100",
      duration: "1 Month",
      channels: "25+",
    },
    {
      name: "GOtv Jinja",
      price: "₦2,250",
      duration: "1 Month",
      channels: "55+",
    },
    {
      name: "GOtv Jolli",
      price: "₦3,300",
      duration: "1 Month",
      channels: "75+",
    },
    {
      name: "GOtv Max",
      price: "₦4,850",
      duration: "1 Month",
      channels: "95+",
      popular: true,
    },
  ];

  const startimesPlans = [
    { name: "Nova", price: "₦1,300", duration: "1 Month", channels: "45+" },
    { name: "Basic", price: "₦2,100", duration: "1 Month", channels: "60+" },
    { name: "Smart", price: "₦2,800", duration: "1 Month", channels: "75+" },
    {
      name: "Classic",
      price: "₦3,500",
      duration: "1 Month",
      channels: "100+",
      popular: true,
    },
  ];

  const getPlans = () => {
    switch (selectedProvider) {
      case "dstv":
        return dstvPlans;
      case "gotv":
        return gotvPlans;
      case "startimes":
        return startimesPlans;
      default:
        return [];
    }
  };

  const handleVerifyCard = () => {
    setIsVerifying(true);
    // Simulate API call
    setTimeout(() => {
      setCustomerName("Emmanuel Elumeze");
      setIsVerifying(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2">
            TV Subscription
          </h1>
          <p className="text-gray-500 flex items-center gap-2">
            <span>Home</span>
            <span className="text-gray-300">/</span>
            <span className="text-orange">TV Subscription</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6">
                <div className="flex items-center gap-3 text-white">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <BiTv className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Renew TV Subscription</h2>
                    <p className="text-white/80 text-sm">
                      Pay for your favorite TV package
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Provider Selection */}
                <div>
                  <label className="block text-blue-950 font-semibold mb-3">
                    Select TV Provider
                  </label>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {tvProviders.map((provider) => (
                      <button
                        key={provider.value}
                        onClick={() => {
                          setSelectedProvider(provider.value);
                          setSelectedPlan("");
                          setCustomerName("");
                        }}
                        className={`border-2 rounded-xl p-5 transition-all text-left ${
                          selectedProvider === provider.value
                            ? "border-orange bg-orange/5 shadow-lg"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="text-4xl mb-3">{provider.logo}</div>
                        <h3 className="font-bold text-blue-950 mb-1">
                          {provider.name}
                        </h3>
                        <p className="text-gray-500 text-xs">
                          {provider.description}
                        </p>
                        {selectedProvider === provider.value && (
                          <IoCheckmarkCircle className="w-5 h-5 text-orange mt-3" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Smart Card Number */}
                {selectedProvider && (
                  <div>
                    <label
                      className="block text-blue-950 font-semibold mb-2"
                      htmlFor="card"
                    >
                      IUC/Smart Card Number
                    </label>
                    <div className="flex gap-3">
                      <div className="flex-1 relative">
                        <input
                          id="card"
                          type="text"
                          value={smartCardNumber}
                          onChange={(e) => {
                            setSmartCardNumber(e.target.value);
                            setCustomerName("");
                          }}
                          placeholder="Enter your card number"
                          className="border-2 border-gray-200 px-4 py-3 w-full rounded-xl outline-none focus:border-orange transition-colors"
                        />
                      </div>
                      <button
                        onClick={handleVerifyCard}
                        disabled={!smartCardNumber || isVerifying}
                        className="bg-orange text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange/90 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        <IoSearchOutline className="w-5 h-5" />
                        {isVerifying ? "Verifying..." : "Verify"}
                      </button>
                    </div>

                    {customerName && (
                      <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
                        <IoCheckmarkCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <div className="text-sm">
                          <p className="text-gray-500">Customer Name</p>
                          <p className="font-semibold text-blue-950">
                            {customerName}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Package Selection */}
                {customerName && (
                  <div>
                    <label className="block text-blue-950 font-semibold mb-3">
                      Select Package
                    </label>
                    <div className="grid gap-3">
                      {getPlans().map((plan, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedPlan(plan.name)}
                          className={`relative border-2 rounded-xl p-4 transition-all text-left ${
                            selectedPlan === plan.name
                              ? "border-orange bg-orange/5 shadow-md"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {plan.popular && (
                            <span className="absolute top-3 right-3 bg-orange text-white text-xs font-semibold px-2 py-1 rounded-full">
                              Popular
                            </span>
                          )}
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h4 className="font-bold text-blue-950 text-lg mb-1">
                                {plan.name}
                              </h4>
                              <div className="flex gap-4 text-sm text-gray-500">
                                <span>📺 {plan.channels} channels</span>
                                <span>⏱️ {plan.duration}</span>
                              </div>
                            </div>
                            <div className="text-right ml-4">
                              <p className="text-orange font-bold text-xl">
                                {plan.price}
                              </p>
                              {selectedPlan === plan.name && (
                                <IoCheckmarkCircle className="w-6 h-6 text-orange mt-2 ml-auto" />
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                {selectedPlan && (
                  <div className="pt-4">
                    <AppButton title="Complete Payment" />
                  </div>
                )}
              </div>
            </div>

            {/* Auto-Renewal Info */}
            {selectedProvider && (
              <div className="mt-6 bg-gradient-to-br from-blue-950 to-blue-900 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-3">💡 Did You Know?</h3>
                <p className="text-white/90 text-sm mb-4">
                  Set up auto-renewal and never miss your favorite shows. We'll
                  automatically renew your subscription before it expires.
                </p>
                <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-2.5 rounded-lg text-sm font-semibold transition-all">
                  Enable Auto-Renewal
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="font-bold text-blue-950 mb-4">
                Subscription Summary
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Provider:</span>
                  <span className="font-semibold text-blue-950">
                    {selectedProvider
                      ? tvProviders.find((p) => p.value === selectedProvider)
                          ?.name
                      : "-"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Card Number:</span>
                  <span className="font-semibold text-blue-950">
                    {smartCardNumber || "-"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Package:</span>
                  <span className="font-semibold text-blue-950">
                    {selectedPlan || "-"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Duration:</span>
                  <span className="font-semibold text-blue-950">
                    {selectedPlan
                      ? getPlans().find((p) => p.name === selectedPlan)
                          ?.duration
                      : "-"}
                  </span>
                </div>
                <div className="pt-3 mt-3 border-t border-gray-200">
                  <div className="flex justify-between">
                    <span className="font-semibold text-blue-950">Total:</span>
                    <span className="font-bold text-orange text-xl">
                      {selectedPlan
                        ? getPlans().find((p) => p.name === selectedPlan)?.price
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
                  <p className="font-semibold mb-2">Important Info</p>
                  <ul className="space-y-2 text-blue-800">
                    <li className="flex gap-2">
                      <span>•</span>
                      <span>Activation within 5 minutes</span>
                    </li>
                    <li className="flex gap-2">
                      <span>•</span>
                      <span>Valid for selected duration</span>
                    </li>
                    <li className="flex gap-2">
                      <span>•</span>
                      <span>Verify card number before payment</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-5 text-white">
              <p className="font-bold mb-2">Need Help?</p>
              <p className="text-white/90 text-sm mb-3">
                Our support team is available 24/7 to assist you
              </p>
              <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm w-full py-2 rounded-lg text-sm font-semibold transition-all">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default TVSubscriptionPage;
