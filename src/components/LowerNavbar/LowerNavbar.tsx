import "./LowerNavbar.css";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

const LowerNavbar = () => {
  const [isToggleOpen, setIsToggleOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className=" lowerNavbar min-h-16 flex flex-col items-center justify-center">
      <div className=" w-[89%] h-16 flex items-center justify-between">
        <div className=" flex gap-4 items-center">
          <img
            alt="bankLogo"
            className=" h-8 cursor-pointer"
            onClick={() => {
              window.location.replace("/");
            }}
          />
          <h1 className="siteTitle text-3xl font-normal">
            Hello
          </h1>
        </div>
        <div className="md:flex items-center hidden">
          {!(
            true && location.pathname !== "/How-much-can-I-borrow"
          ) && (
            <a
              href="/"
              className="navItem text-xl px-4 py-3 cursor-pointer"
              onClick={(e) => {
                // Only intercept left-clicks
                if (e.button === 0 && !e.metaKey && !e.ctrlKey) {
                  e.preventDefault();
                  window.location.replace("/");
                }
              }}
            >
              Hello
            </a>
          )}

          <div className="verticalLine h-6 mx-3"></div>

          <a
            href="/How-much-can-I-borrow"
            className="navItem text-xl px-4 py-3 cursor-pointer"
            onClick={(e) => {
              if (e.button === 0 && !e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                navigate("/How-much-can-I-borrow");
              }
            }}
          >
            Two
          </a>
        </div>

        <div
          className=" md:hidden items-center cursor-pointer"
          onClick={() => setIsToggleOpen(!isToggleOpen)}
        >
        </div>
      </div>
      <div
        className={`w-[100%] md:hidden pb-1 px-1 transition-all duration-700 overflow-hidden ${
          isToggleOpen ? "max-h-40" : "max-h-0"
        }`}
      >
        {!(
          true && location.pathname !== "/How-much-can-I-borrow"
        ) && (
          <a
            href="/"
            className="navItem text-xl px-4 py-2 cursor-pointer block"
            onClick={(e) => {
              if (e.button === 0 && !e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                window.location.replace("/");
              }
            }}
          >
            One
          </a>
        )}
        <a
          href="/How-much-can-I-borrow"
          className="navItem text-xl px-4 py-2 cursor-pointer block"
          onClick={(e) => {
            if (e.button === 0 && !e.metaKey && !e.ctrlKey) {
              e.preventDefault();
              navigate("/How-much-can-I-borrow");
            }
          }}
        >
          Two
        </a>
      </div>
    </nav>
  );
};

export default LowerNavbar;
