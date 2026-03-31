import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";
import axios from "axios";
const Navbar = () => {
  const navigate = useNavigate();

  const { BackendUrl, setIsLoggedIn, setUserData, userData } = useAppContext();

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(BackendUrl + "/api/auth/logout");
      // console.log("logout data", data);
      data.message === "User logged out successfully" && setIsLoggedIn(false);
      data.message === "User logged out successfully" && setUserData(false);

      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  const getVerifyOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(BackendUrl + "/api/auth/sendOtp");
      console.log("verify otp data", data);
      data.message ==='OTP sent'? navigate("/emailVerify") : console.log("error in data");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <nav className="w-full flex items-center justify-between p-4 bg-white shadow-md">
      {/* Logo */}
      <div className="flex items-center">
        <img src={assets.logo} alt="Logo" className="h-10 w-auto" />
      </div>
      {/* Login Button */}
      {userData ? (
        <div className="relative group inline-block">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center cursor-pointer">
            {userData.username[0].toUpperCase()}
          </div>

          <div className="absolute right-0 top-full mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-white shadow-lg rounded-lg w-40 z-50">
            <ul className="py-2">
              { !userData.account && (
                <li onClick={getVerifyOtp}
                 className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Verify Email
                </li>
              )}
              <li
                onClick={logout}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              >
                Logout
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Login
          <img src={assets.arrow_icon} alt="Arrow Icon" className="h-4 w-4" />
        </button>
      )}
    </nav>
  );
};

export default Navbar;
