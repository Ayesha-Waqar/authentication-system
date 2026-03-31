import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext"; // correct path
import axios from "axios";

axios.defaults.withCredentials = true;

const EmailVerify = () => {
  const navigate = useNavigate();
  const inputRefs = React.useRef([]);
  const { BackendUrl, setIsLoggedIn, getUserData } = useAppContext();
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
    const paste = e.clipboardData.getData("text");
    const pasteArray = paste.split("");
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const otp = inputRefs.current.map((input) => input.value).join("");

      const { data } = await axios.post(
        BackendUrl + "/api/auth/verifyEmail",
        { otp },
        { withCredentials: true },
      );
      console.log(data);
      if (data.message==='Account verified') {
        await getUserData();
        navigate("/");
      } else {
        console.log("error ha", data.message);
      }
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            onClick={() => navigate("/")}
            src={assets.logo}
            alt="Logo"
            className="w-20 h-20 cursor-pointer"
          />
        </div>

        {/* Form */}
        <form className="text-center">
          <h1 className="text-2xl font-semibold mb-2">Verify OTP</h1>
          <p className="text-gray-500 text-sm mb-6">
            Enter the 6-digit OTP sent to your email
          </p>

          {/* OTP Inputs */}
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
                  onInput={(e) => {
                    handleInput(e, index);
                  }}
                  onKeyDown={(e) => {
                    handleKeyDown(e, index);
                  }}
                  onPaste={handlePaste}
                  className="w-12 h-12 text-center border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ))}
          </div>

          {/* Button */}
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmailVerify;
