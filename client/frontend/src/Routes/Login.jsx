import { useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext"; // correct path
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [state, setState] = useState("Sign Up");
  const [username, setName] = useState("");
  const [password, setPass] = useState("");
  const [email, setEmail] = useState("");
  const { BackendUrl,  setIsLoggedIn , getUserData } = useAppContext();

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      axios.defaults.withCredentials = true;
      if (state === "Sign Up") {
        const res = await axios.post(BackendUrl + "/api/auth/register", {
          username,
          email,
          password,
        } , { withCredentials: true });
        const data = res.data;
        // console.log(data)
        if (data.message==='User Registered Sucessfully') {
          setIsLoggedIn(true);
          getUserData()
          navigate('/')
        } else {
          console.log("error")
          alert(data.message);
        }
      } else {
        const res = await axios.post(BackendUrl + "/api/auth/login", {
          email,
          password,
        },{ withCredentials: true });
        const data = res.data;
        // console.log(data)
        if (data.message==='user loggedIn sucessfully') {
          setIsLoggedIn(true);
          getUserData()
          // console.log('yes')
          setTimeout(() => {
            // console.log("yes loged inn")
            navigate("/");
          }, 100); // 100ms delay
        } else {
          alert(data.message);
        }
      }
    } catch (err) {
      console.log(err);
      alert("cant submit");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            onClick={() => {
              navigate("/");
            }}
            src={assets.logo}
            alt="Logo"
            className="w-24 h-24"
          />
        </div>

        {/* Heading */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {state === "Sign Up" ? "Create Account" : "Login Account"}
          </h2>
          <p className="text-gray-500 mt-2">
            {state === "Sign Up" ? "Create Your Account" : "Login Your Account"}
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {state === "Sign Up" && (
            <div className="flex items-center border rounded-lg p-2">
              <img
                src={assets.person_icon}
                alt="Person"
                className="w-6 h-6 mr-2"
              />
              <input
                onChange={(e) => {
                  setName(e.target.value);
                }}
                value={username}
                type="text"
                placeholder="Enter Full Name"
                required
                className="w-full outline-none"
              />
            </div>
          )}

          <div className="flex items-center border rounded-lg p-2">
            <img src={assets.mail_icon} alt="Email" className="w-6 h-6 mr-2" />
            <input
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              value={email}
              type="email"
              placeholder="Enter Email"
              required
              className="w-full outline-none"
            />
          </div>

          <div className="flex items-center border rounded-lg p-2">
            <img
              src={assets.lock_icon}
              alt="Password"
              className="w-6 h-6 mr-2"
            />
            <input
              onChange={(e) => {
                setPass(e.target.value);
              }}
              value={password}
              type="password"
              placeholder="Password"
              required
              className="w-full outline-none"
            />
          </div>

          <p
            onClick={() => navigate("/ResetPass")}
            className="text-right text-sm text-blue-500 cursor-pointer hover:underline"
          >
            Forgot Password?
          </p>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            {state}
          </button>
        </form>

        {/* Toggle Sign In / Sign Up */}
        <p className="text-center text-gray-500 mt-4">
          {state === "Sign Up" ? (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setState("Login")}
                className="text-blue-500 cursor-pointer hover:underline"
              >
                Login Here
              </span>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <span
                onClick={() => setState("Sign Up")}
                className="text-blue-500 cursor-pointer hover:underline"
              >
                Sign Up Here
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Login;
