import { API_URL } from "../config";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";

const URL = `${API_URL}/api/auth/login`;

export const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const { storeTokenInLS } = useAuth();

  // handling the input values

  const handleInputField = (e) => {
    // console.log(e);
    let name = e.target.name;
    let value = e.target.value;
    // console.log(value);

    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    // console.log(e);
    e.preventDefault();
    // console.log(user);

    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      if (response.ok) {
        toast.success("Login Successful");

        const res_data = await response.json();
        // console.log("server response", res_data);
        storeTokenInLS(res_data.token);
        // localStorage.setItem("token", res_data.token);

        setUser({ email: "", password: "" });
        navigate("/");
      } else {
        toast.error("invalid credential");
        console.log("invalid credential");
      }
      console.log("Login response", response);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <section>
        <main>
          <div className="section-login">
            <div className="container grid grid-two-cols ">
              <div className="login-image">
                <img src="/Images/Login.png" alt="" width="585" height="350" />
              </div>

              {/* lets tackle login form */}
              <div className="login-form">
                <h1 className="main-heading mb-3">Login Form</h1>
                <br />

                <form onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="email"> Email Address</label>
                    <input
                      type="text"
                      name="email"
                      placeholder="enter email address"
                      id="email"
                      required
                      autoComplete="off"
                      value={user.email}
                      onChange={handleInputField}
                    />
                  </div>

                  <div>
                    <label htmlFor="password"> Password</label>
                    <input
                      type="password"
                      name="password"
                      placeholder="enter password "
                      id="password"
                      required
                      autoComplete="off"
                      value={user.password}
                      onChange={handleInputField}
                    />
                  </div>
                  <div>
                    <button type="submit" className="btn btn-submit">
                      Login Now
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </main>
      </section>
    </>
  );
};
