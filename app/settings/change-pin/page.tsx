"use client";
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AppInput from "@/components/common/AppInput";
import AppButton from "@/components/common/AppButton";
import {
  FiLock,
  FiShield,
  FiCheckCircle,
  FiAlertCircle,
  FiKey,
} from "react-icons/fi";
import { RiLockPasswordLine } from "react-icons/ri";
import { IoShieldCheckmark } from "react-icons/io5";

function ChangePin() {
  const [password, setPassword] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  // PIN validation
  const isPinValid = newPin.length === 4 && /^\d+$/.test(newPin);
  const pinsMatch = newPin === confirmPin && confirmPin.length > 0;

  const securityFeatures = [
    {
      icon: FiKey,
      title: "Quick Access",
      description: "Use PIN for faster login and transactions",
    },
    {
      icon: FiShield,
      title: "Secure Transactions",
      description: "Verify purchases with your PIN",
    },
    {
      icon: IoShieldCheckmark,
      title: "Account Protection",
      description: "Additional layer of security for your account",
    },
  ];

  const pinGuidelines = [
    "Must be exactly 4 digits",
    "Only numbers are allowed",
    "Avoid sequential numbers (1234, 4321)",
    "Don't use your birth year or common PINs",
    "Keep your PIN confidential",
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2 flex items-center gap-3">
            <RiLockPasswordLine className="text-orange" />
            Change Transaction PIN
          </h1>
          <p className="text-gray-500 flex items-center gap-2">
            <span>Home</span>
            <span className="text-gray-300">/</span>
            <span className="text-orange">Security Settings</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-orange to-orange/80 p-6 text-white">
                <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                  <FiKey className="text-2xl" />
                  Update Your Transaction PIN
                </h2>
                <p className="text-white/90 text-sm">
                  Secure your transactions with a 4-digit PIN
                </p>
              </div>

              {/* Form Body */}
              <div className="p-6 space-y-6">
                {/* Info Alert */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
                  <FiAlertCircle className="text-blue-500 text-xl flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-900 font-semibold mb-1">
                      Security Verification Required
                    </p>
                    <p className="text-sm text-blue-700">
                      Enter your account password to verify your identity before
                      changing your PIN.
                    </p>
                  </div>
                </div>

                {/* Current Password */}
                <div>
                  <AppInput
                    label="Account Password"
                    isDigit={false}
                    name="current_password"
                    readonly={false}
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your account password"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    This is your account login password, not your current PIN
                  </p>
                </div>

                {/* Divider */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-blue-950 mb-4">
                    New Transaction PIN
                  </h3>
                </div>

                {/* New PIN */}
                <div>
                  <AppInput
                    label="New 4-Digit PIN"
                    isDigit={true}
                    name="new_pin"
                    readonly={false}
                    type="password"
                    maxLength={4}
                    value={newPin}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 4);
                      setNewPin(value);
                    }}
                    placeholder="Enter 4-digit PIN"
                  />

                  {/* PIN Validation Indicator */}
                  {newPin && (
                    <div className="mt-2 flex items-center gap-2">
                      {isPinValid ? (
                        <>
                          <FiCheckCircle className="text-green-500" />
                          <span className="text-xs text-green-600 font-semibold">
                            Valid PIN format
                          </span>
                        </>
                      ) : (
                        <>
                          <FiAlertCircle className="text-red-500" />
                          <span className="text-xs text-red-600 font-semibold">
                            PIN must be exactly 4 digits
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Confirm PIN */}
                <div>
                  <AppInput
                    label="Confirm New PIN"
                    isDigit={true}
                    name="confirm_pin"
                    readonly={false}
                    type="password"
                    maxLength={4}
                    value={confirmPin}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 4);
                      setConfirmPin(value);
                    }}
                    placeholder="Re-enter 4-digit PIN"
                  />

                  {/* PIN Match Indicator */}
                  {confirmPin && (
                    <div className="mt-2 flex items-center gap-2">
                      {pinsMatch ? (
                        <>
                          <FiCheckCircle className="text-green-500" />
                          <span className="text-xs text-green-600 font-semibold">
                            PINs match
                          </span>
                        </>
                      ) : (
                        <>
                          <FiAlertCircle className="text-red-500" />
                          <span className="text-xs text-red-600 font-semibold">
                            PINs do not match
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* PIN Guidelines */}
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <FiShield className="text-orange" />
                    PIN Guidelines:
                  </h4>
                  <div className="space-y-2">
                    {pinGuidelines.map((guideline, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-orange rounded-full mt-1.5 flex-shrink-0"></span>
                        <span className="text-xs text-gray-600">
                          {guideline}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <AppButton title="Update PIN" />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Security Features */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-blue-950 mb-4 flex items-center gap-2">
                <IoShieldCheckmark className="text-orange text-xl" />
                PIN Benefits
              </h3>
              <div className="space-y-4">
                {securityFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="bg-orange/10 p-2 rounded-lg flex-shrink-0">
                      <feature.icon className="text-orange" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-950 text-sm mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Last Changed */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <FiCheckCircle className="text-blue-600 text-xl" />
                <h3 className="font-bold text-blue-950">PIN Status</h3>
              </div>
              <p className="text-sm text-gray-600 mb-1">
                Your PIN was last updated:
              </p>
              <p className="text-lg font-bold text-blue-950">Never changed</p>
            </div>

            {/* Warning Card */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <FiAlertCircle className="text-yellow-600 text-xl flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-yellow-900 mb-2">
                    Important Notice
                  </h3>
                  <p className="text-sm text-yellow-800 mb-3">
                    Never share your PIN with anyone, including our support
                    staff.
                  </p>
                  <ul className="space-y-1 text-xs text-yellow-700">
                    <li>• Don't write down your PIN</li>
                    <li>• Change PIN if compromised</li>
                    <li>• Use unique PIN for this service</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Notice */}
        <div className="bg-gradient-to-br from-blue-950 to-blue-900 rounded-2xl p-6 text-white">
          <div className="flex items-start gap-4">
            <div className="bg-white/20 p-3 rounded-xl flex-shrink-0">
              <FiLock className="text-2xl" />
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">Your Security Matters</h3>
              <p className="text-blue-100 text-sm">
                We use industry-standard encryption to protect your PIN. Your
                transaction PIN is stored securely and cannot be viewed by
                anyone, including our staff members.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ChangePin;
