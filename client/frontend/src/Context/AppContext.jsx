import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

const AppContext = createContext();

export const AppContextProvider = (props) => {
  const BackendUrl = import.meta.env.VITE_PORT_URL;
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  const getUserData = async () => {
    try {
      const { data } = await axios.get(BackendUrl + "/api/user/info");
      // console.log(data);
      data.message === "User info fetched"
        ? setUserData(data.userData)
        : console.log("error in data response");
    } catch (err) {
      console.log(err);
    }
  };

  const getAuthState = async () => {
    try {
      const { data } = await axios.get(BackendUrl + "/api/auth/isAuth", {
        withCredentials: true,
      });
      // console.log(data);
      if (data.success) {
        setIsLoggedIn(true);
        getUserData();
      } else {
        setIsLoggedIn(false);
      }
    } catch (err) {
      console.log(err.response?.data || err.message);
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    getAuthState();
  }, []);
  const value = {
    BackendUrl,
    isLoggedIn,
    setIsLoggedIn,
    userData,
    setUserData,
    getUserData,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};
export const useAppContext = () => useContext(AppContext);
