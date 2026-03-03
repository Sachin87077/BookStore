import { useEffect, useState } from "react";
import Login from "./Login";
import Logout from "./Logout";
import { useAuth } from "../context/AuthProvider";

function Navbar() {
  const [authUser] = useAuth();
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );
  const [scrolled, setScrolled] = useState(false);

  // Dark mode
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all ${
        scrolled ? "shadow-md bg-base-200" : "bg-base-100"
      } dark:bg-slate-800`}
    >
      <div className="navbar max-w-7xl mx-auto px-4">
        <div className="navbar-start">
          <span className="text-2xl font-bold">BookStore</span>
        </div>

        <div className="navbar-end space-x-3">
          <button
            className="btn btn-ghost"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>

          {authUser ? (
            <Logout />
          ) : (
            <>
              <button
                className="btn btn-primary"
                onClick={() =>
                  document.getElementById("my_modal_3").showModal()
                }
              >
                Login
              </button>
              <Login />
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;