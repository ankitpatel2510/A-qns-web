//  NavLink is stoping the page for refreshing
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { useAuth } from "../store/auth";

export const Navbar = () => {
  const { isLoggedIn } = useAuth();
  return (
    <>
      <header>
        <div className="main">
          <div className="container  ">
            <div className="logo-brand">
              <NavLink to="/">
                <NavLink to="/">Quantum Nexus Solutions</NavLink>
                {/* <img
                  src="./Images/qnsCOlor.jpg"
                  alt="logo"
                  width="150px"
                  height="42px"
                /> */}
              </NavLink>
            </div>

            <nav>
              <ul>
                <li>
                  <NavLink to="/"> Home </NavLink>
                </li>
                <li>
                  <NavLink to="/about"> About </NavLink>
                </li>
                <li>
                  <NavLink to="/contact"> Contact</NavLink>
                </li>
                <li>
                  <NavLink to="/service"> Service </NavLink>
                </li>

                {isLoggedIn ? (
                  <li>
                    <NavLink to="/logout">Logout</NavLink>
                  </li>
                ) : (
                  <>
                    <li>
                      <NavLink to="/register"> Register</NavLink>
                    </li>
                    <li>
                      <NavLink to="/login"> Login</NavLink>
                    </li>
                  </>
                )}
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};
