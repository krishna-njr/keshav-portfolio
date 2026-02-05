import { Menu, X } from "lucide-react";
import React, { useState } from "react";
import logo from "../assets/logo.png"; // Import the image
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuBarOpen, setIsMenuBarOpen] = useState(false);

  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);

    window.scrollTo({
      top: elem?.offsetTop,
      behavior: "smooth",
    });
  };
  return (
    <nav
      id="navbar"
      className="border- fixed z-999 mt-2 max-h-16 w-full max-w-7xl rounded-full px-2 backdrop-blur-xs sm:h-20 md:h-25"
    >
      {/*  logo part and site name :  */}
      <div className="flex justify-between p-2">
        <a href="/" className="flex items-center gap-3">
          <img
            className="inline h-11 w-11 rounded-full sm:h-11 sm:w-11 md:h-12 md:w-12"
            src={logo}
            alt="porfolio logo"
          />
          <div>
            <span className="text-xl text-blue-100 md:text-2xl">
              KV{" "}
              <span className="text-lg text-blue-300 md:text-xl"> .dev </span>
            </span>
            {/* <span className="text-blue-300 text-lg"> .div </span> */}
          </div>
        </a>

        {/* links :  */}

        <div className="hidden items-center space-x-2.5 md:flex md:text-2xl md:text-yellow-200 [&_a:hover]:text-slate-300">
          {/* <Link to="/"> Home </Link>/ */}
          <a
            href="#portfolio"
            onClick={(e) => handleScroll(e, "#portfolio")}
            className=""
          >
            {" "}
            Portfolio{" "}
          </a>
          <a
            href="#about"
            onClick={(e) => handleScroll(e, "#about")}
            className=""
          >
            {" "}
            About{" "}
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, "#contact")}
            className=""
          >
            {" "}
            Contact{" "}
          </a>
        </div>

        <button
          className="text-slate-300 hover:text-white md:hidden"
          onClick={() => setIsMenuBarOpen((prev) => !prev)}
        >
          {isMenuBarOpen ? (
            <X className="h-7 w-7 stroke-blue-300 sm:h-8 sm:w-8" />
          ) : (
            <Menu className="h-7 w-7 stroke-slate-300 sm:h-8 sm:w-8" />
          )}
          {/* <Menu className="w-5 h-5 sm:w-7 sm:h-7" /> */}
        </button>
      </div>

      {/* {isMenuBarOpen && ( */}
      <div
        className={`fixed top-16 left-0 z-1000 flex w-full items-center justify-center overflow-hidden bg-transparent backdrop-blur-sm transition-all duration-500 ease-in-out ${isMenuBarOpen ? "min-h-full opacity-100" : "pointer-events-none min-h-0 opacity-0"} text-yellow-200 md:hidden [&_a:hover]:text-slate-300`}
      >
        <div className="font-italic [&_a:hover] flex flex-col gap-10 text-center text-3xl text-yellow-200 sm:text-4xl">
          <a
            href="#portfolio"
            onClick={(e) => {
              (handleScroll(e, "#portfolio"),
                setIsMenuBarOpen((prev) => !prev));
            }}
          >
            Portfolio
          </a>
          <a
            href="#about"
            onClick={(e) => {
              (handleScroll(e, "#about"), setIsMenuBarOpen((prev) => !prev));
            }}
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              (handleScroll(e, "#contact"), setIsMenuBarOpen((prev) => !prev));
            }}
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
