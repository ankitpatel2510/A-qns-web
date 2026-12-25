import { API_URL } from "../config";
import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState("");
  const [services, setServices] = useState([]);
  const authorizationToken = `Bearer ${token}`;

  const storeTokenInLS = (serverToken) => {
    setToken(serverToken);
    return localStorage.setItem("token", serverToken);
  };

  let isLoggedIn = !!token; //  if there's a token in the LS then it's true otherwise false;

  // tackling the logout functionality\

  const LogoutUser = () => {
    setToken("");
    return localStorage.removeItem("token");
  };

  // JWT AUTHENTICATION - to get the currently loggedIN user data

  const userAuthentication = async () => {
    try {
      const response = await fetch(`${API_URL}/api/auth/user`, {
        method: "GET",
        headers: {
          // Authorization: `Bearer ${token}`,
          Authorization: authorizationToken,
        },
      });
      // console.log("tt", token);

      if (response.ok) {
        const data = await response.json();
        // console.log("user data--", data.userData);
        setUser(data.userData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // to fetch the services data from the database

  const getServices = async () => {
    try {
      const response = await fetch(`${API_URL}/api/data/service`, {
        method: "GET",
      });

      if (response.ok) {
        const data = await response.json();
        // console.log("RESPONSE DATA", data.msg);
        setServices(data.msg);
      }
    } catch (error) {
      console.log(`services frontend error: ${error}`);
    }
  };
  useEffect(() => {
    getServices();
    userAuthentication();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        storeTokenInLS,
        LogoutUser,
        user,
        services,
        authorizationToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);
  if (!authContextValue) {
    throw new Error("useAuth  must be used within the AuthProvider ");
  }

  return authContextValue;
};
