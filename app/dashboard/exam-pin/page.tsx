"use client";
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AppDropDown from "@/components/common/AppDropDown";
import AppInput from "@/components/common/AppInput";
import AppButton from "@/components/common/AppButton";
import { Options } from "@/types/app-types";
import { FaGraduationCap, FaCheckCircle, FaInfoCircle } from "react-icons/fa";
import { IoWalletOutline } from "react-icons/io5";
import { FiArrowRight } from "react-icons/fi";

function ExamPinPage() {
  const [selectedExam, setSelectedExam] = useState("");

  const examOptions: Options[] = [
    { title: "--Select Exam Type--", value: "" },
    { title: "WAEC", value: "waec" },
    { title: "NECO", value: "neco" },
    { title: "NABTEB", value: "nabteb" },
  ];

  const examDetails = [
    {
      type: "WAEC",
      price: "₦3,500",
      description: "West African Examination Council",
      validity: "Valid for current exam year",
    },
    {
      type: "NECO",
      price: "₦1,000",
      description: "National Examination Council",
      validity: "Valid for current exam year",
    },
    {
      type: "NABTEB",
      price: "₦1,500",
      description: "National Business and Technical Examinations Board",
      validity: "Valid for current exam year",
    },
  ];

  const features = [
    "Instant PIN delivery",
    "24/7 availability",
    "Secure transaction",
    "Valid & verified PINs",
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2 flex items-center gap-3">
            <FaGraduationCap className="text-orange" />
            Exam PIN Purchase
          </h1>
          <p className="text-gray-500 flex items-center gap-2">
            <span>Home</span>
            <span className="text-gray-300">/</span>
            <span className="text-orange">Exam Pin</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-orange to-orange/80 p-6 text-white">
                <h2 className="text-xl font-bold mb-1">Select Exam Type</h2>
                <p className="text-white/80 text-sm">
                  Choose your exam and get instant PIN delivery
                </p>
              </div>

              {/* Form Body */}
              <div className="p-6 space-y-6">
                <AppDropDown
                  title="Exam Type"
                  options={examOptions}
                  onChange={(e) => setSelectedExam(e.target.value)}
                />

                <AppInput
                  label="Price"
                  name="amount"
                  readonly={true}
                  placeholder="Select exam type to see price"
                />

                <AppInput
                  label="Quantity"
                  name="quantity"
                  type="number"
                  placeholder="Enter number of PINs"
                />

                {/* Info Alert */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
                  <FaInfoCircle className="text-blue-500 text-xl flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-900 font-semibold mb-1">
                      Important Notice
                    </p>
                    <p className="text-sm text-blue-700">
                      Exam PINs are non-refundable once purchased. Please verify
                      your selection before proceeding.
                    </p>
                  </div>
                </div>

                <AppButton title="Purchase PIN" icon={<FiArrowRight />} />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Support Card */}
            <div className="bg-gradient-to-br from-orange/10 to-orange/5 border border-orange/20 rounded-2xl p-6">
              <h3 className="font-bold text-blue-950 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Our support team is available 24/7 to assist you
              </p>
              <button className="text-orange font-semibold text-sm hover:underline">
                Contact Support →
              </button>
            </div>
          </div>
        </div>

        {/* Exam Pricing Cards */}
        <div>
          <h2 className="text-2xl font-bold text-blue-950 mb-4">
            Available Exam PINs
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {examDetails.map((exam, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6 border-2 border-transparent hover:border-orange cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-orange/10 p-3 rounded-xl group-hover:bg-orange/20 transition-colors">
                    <FaGraduationCap className="text-2xl text-orange" />
                  </div>
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                    Available
                  </span>
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-1">
                  {exam.type}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{exam.description}</p>
                <div className="border-t pt-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Price per PIN</span>
                    <span className="text-orange font-bold text-lg">
                      {exam.price}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">{exam.validity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ExamPinPage;
