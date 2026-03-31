import React, { useState, useRef } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";
import axios from "axios";

const ResetPass = () => {
  const [email, setEmail] = useState("");
  const [newPass, setNewPassword] = useState("");
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);
  const [notification, setNotification] = useState(""); // added notification state

  const navigate = useNavigate();
  const inputRefs = useRef([]);
  const { BackendUrl } = useAppContext();
  axios.defaults.withCredentials = true;

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").slice(0, 6);
    paste.split("").forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };

  const onSubmitEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(BackendUrl + "/api/auth/resetOtp", { email });
      if (data.message === "OTP sent") {
        setNotification("OTP sent to your email.");
        setIsEmailSent(true);
      } else {
        setNotification("Error sending OTP.");
      }
    } catch (err) {
      setNotification("Server error. Try again.");
    }
  };

  const onSubmitOtp = (e) => {
    e.preventDefault();
    const otpArray = inputRefs.current.map((input) => input.value);
    setOtp(otpArray.join(""));
    setIsOtpSubmitted(true);
  };

  const onSubmitPass = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(BackendUrl + "/api/auth/resetPass", {
        email,
        newPass,
        otp,
      });
      if (data.message === "Password Reset") {
        setNotification("✅ Password updated successfully!");
        setTimeout(() => navigate("/"), 2000); // navigate after 2s so user can see notification
      } else {
        setNotification("❌ Problem updating password. Check OTP or try again.");
      }
    } catch (err) {
      setNotification("Server error. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 gap-8">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <img
          onClick={() => navigate("/")}
          src={assets.logo}
          alt="Logo"
          className="w-24 h-24 cursor-pointer"
        />
      </div>

      {/* Notification */}
      {notification && (
        <div className="w-full max-w-md bg-yellow-100 text-yellow-800 p-3 rounded-lg text-center mb-2">
          {notification}
        </div>
      )}

      {/* Reset Email Form */}
      {!isEmailSent && (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">Reset Pass</h2>
          <form onSubmit={onSubmitEmail}>
            <p className="mb-2">Enter your registered email address</p>
            <div className="flex items-center gap-2 border rounded-lg p-2 mb-4">
              <img src={assets.mail_icon} alt="Mail" className="w-6 h-6" />
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </form>
        </div>
      )}

      {/* OTP Form */}
      {isEmailSent && !isOtpSubmitted && (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-center mb-2">Verify OTP</h2>
          <p className="text-gray-500 text-sm text-center mb-6">
            Enter the 6-digit OTP sent to your email
          </p>
          <form onSubmit={onSubmitOtp} className="text-center">
            <div className="flex justify-between gap-2 mb-6">
              {Array(6)
                .fill(0)
                .map((_, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    required
                    ref={(e) => (inputRefs.current[index] = e)}
                    onInput={(e) => handleInput(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    className="w-12 h-12 text-center border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ))}
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </form>
        </div>
      )}

      {/* Reset Password Form */}
      {isOtpSubmitted && (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">Reset Pass</h2>
          <form onSubmit={onSubmitPass}>
            <p className="mb-2">Enter your new password</p>
            <div className="flex items-center gap-2 border rounded-lg p-2 mb-4">
              <img src={assets.lock_icon} alt="Lock" className="w-6 h-6" />
              <input
                type="password"
                placeholder="Password"
                required
                value={newPass}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ResetPass;