"use client";
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AppInput from "@/components/common/AppInput";
import AppButton from "@/components/common/AppButton";
import {
  FiLock,
  FiShield,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiAlertCircle,
} from "react-icons/fi";
import { IoShieldCheckmark } from "react-icons/io5";

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password strength checker
  const getPasswordStrength = (password: string) => {
    if (!password) return { strength: 0, label: "", color: "" };

    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    const levels = [
      { strength: 1, label: "Very Weak", color: "bg-red-500" },
      { strength: 2, label: "Weak", color: "bg-orange-500" },
      { strength: 3, label: "Fair", color: "bg-yellow-500" },
      { strength: 4, label: "Good", color: "bg-blue-500" },
      { strength: 5, label: "Strong", color: "bg-green-500" },
    ];

    return levels.find((l) => l.strength === strength) || levels[0];
  };

  const passwordStrength = getPasswordStrength(newPassword);

  const passwordRequirements = [
    { text: "At least 8 characters", met: newPassword.length >= 8 },
    { text: "Contains lowercase letter", met: /[a-z]/.test(newPassword) },
    { text: "Contains uppercase letter", met: /[A-Z]/.test(newPassword) },
    { text: "Contains number", met: /[0-9]/.test(newPassword) },
    {
      text: "Contains special character",
      met: /[^a-zA-Z0-9]/.test(newPassword),
    },
  ];

  const securityTips = [
    "Use a unique password that you don't use for other accounts",
    "Avoid using personal information in your password",
    "Consider using a password manager",
    "Change your password regularly for better security",
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2 flex items-center gap-3">
            <FiLock className="text-orange" />
            Change Password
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
              <div className="bg-gradient-to-r from-blue-950 to-blue-900 p-6 text-white">
                <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                  <IoShieldCheckmark className="text-2xl" />
                  Update Your Password
                </h2>
                <p className="text-blue-100 text-sm">
                  Keep your account secure with a strong password
                </p>
              </div>

              {/* Form Body */}
              <div className="p-6 space-y-6">
                {/* Current Password */}
                <div>
                  <AppInput
                    label="Current Password"
                    isDigit={false}
                    name="current_password"
                    readonly={false}
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter your current password"
                  />
                </div>

                {/* Divider */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-blue-950 mb-4">
                    New Password
                  </h3>
                </div>

                {/* New Password */}
                <div>
                  <AppInput
                    label="New Password"
                    isDigit={false}
                    name="new_password"
                    readonly={false}
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter your new password"
                  />

                  {/* Password Strength Indicator */}
                  {newPassword && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-600">
                          Password Strength:
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            passwordStrength.strength <= 2
                              ? "text-red-600"
                              : passwordStrength.strength === 3
                                ? "text-yellow-600"
                                : "text-green-600"
                          }`}
                        >
                          {passwordStrength.label}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${passwordStrength.color} transition-all duration-300`}
                          style={{
                            width: `${(passwordStrength.strength / 5) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <AppInput
                    isDigit={false}
                    label="Confirm New Password"
                    name="confirm_password"
                    readonly={false}
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your new password"
                  />

                  {/* Password Match Indicator */}
                  {confirmPassword && (
                    <div className="mt-2 flex items-center gap-2">
                      {newPassword === confirmPassword ? (
                        <>
                          <FiCheckCircle className="text-green-500" />
                          <span className="text-xs text-green-600 font-semibold">
                            Passwords match
                          </span>
                        </>
                      ) : (
                        <>
                          <FiAlertCircle className="text-red-500" />
                          <span className="text-xs text-red-600 font-semibold">
                            Passwords do not match
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Password Requirements */}
                {newPassword && (
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Password Requirements:
                    </h4>
                    <div className="space-y-2">
                      {passwordRequirements.map((req, index) => (
                        <div key={index} className="flex items-center gap-2">
                          {req.met ? (
                            <FiCheckCircle className="text-green-500 text-sm" />
                          ) : (
                            <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                          )}
                          <span
                            className={`text-xs ${req.met ? "text-green-700 font-semibold" : "text-gray-600"}`}
                          >
                            {req.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <AppButton title="Update Password" />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Security Tips Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-orange/10 p-3 rounded-xl">
                  <FiShield className="text-orange text-xl" />
                </div>
                <h3 className="font-bold text-blue-950">Security Tips</h3>
              </div>
              <ul className="space-y-3">
                {securityTips.map((tip, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm text-gray-600"
                  >
                    <span className="w-1.5 h-1.5 bg-orange rounded-full mt-2 flex-shrink-0"></span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Last Changed Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <FiCheckCircle className="text-blue-600 text-xl" />
                <h3 className="font-bold text-blue-950">Last Changed</h3>
              </div>
              <p className="text-sm text-gray-600 mb-1">
                Your password was last updated on:
              </p>
              <p className="text-lg font-bold text-blue-950">Never changed</p>
            </div>

            {/* Help Card */}
          </div>
        </div>

        {/* Security Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 flex gap-4">
          <FiAlertCircle className="text-yellow-600 text-2xl flex-shrink-0" />
          <div>
            <h3 className="font-bold text-yellow-900 mb-1">
              Important Security Notice
            </h3>
            <p className="text-sm text-yellow-800">
              After changing your password, you will be logged out from all
              devices. You'll need to log in again with your new password.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ChangePassword;
