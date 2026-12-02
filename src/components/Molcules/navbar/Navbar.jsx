import { useState } from "react";
import { Logo } from "../../Atoms/index.js";
import "./navbar.css";
import { Link, useLocation } from "react-router-dom";
import { MdClose, MdMenu } from "react-icons/md";
import { itemList } from "./data.js";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  const handleClick = () => {
    setShowMenu(false);
  };
  const toggleMenu = () => {
    setShowMenu((prev) => !prev);
  };

  return (
    <header className="mx-auto lg:w-full rounded-xl bg-white z-[60] px-6 lg:px-0 text-gray-600 body-font sticky top-0 shadow-sm">
      <div className="w-full lg:w-[85%] mx-auto flex flex-row items-center justify-between">
        <Link
          to="/"
          className="flex title-font font-medium items-center"
          onClick={handleClick}
        >
          <Logo />
        </Link>

        <button
          type="button"
          onClick={toggleMenu}
          aria-label={showMenu ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={showMenu}
          className="z-50 lg:hidden p-2 text-gray-900 focus:outline-none"
        >
          {showMenu ? <MdClose size={24} /> : <MdMenu size={24} />}
        </button>

        {/* Desktop Navigation */}
        <nav className="mr-0 md:ml-auto p-3 text-base hidden lg:flex items-center justify-center">
          <NavLinks items={itemList} />
          <Link onClick={handleClick} to="/contact">
            <button
              type="button"
              className="bg-custom-gradient inline-flex items-center border-0 py-1.5 px-4 rounded-lg focus:outline-none text-white text-sm font-medium"
            >
              Contact
            </button>
          </Link>
        </nav>

        {/* Mobile Navigation */}
        <div
          onClick={handleClick}
          className={`${
            showMenu
              ? "z-50 w-full h-screen flex flex-col lg:hidden fixed right-0 top-0 bg-[rgba(0,0,0,0.4)]"
              : "hidden"
          }`}
        >
          <nav
            onClick={(e) => e.stopPropagation()}
            className="w-11/12 sm:w-5/12 flex flex-col lg:hidden border absolute right-4 top-[68px] rounded-xl bg-white p-5 gap-3 shadow-xl"
          >
            <NavLinks items={itemList} handleClick={handleClick} isMobile />
            <Link onClick={handleClick} to="/contact" className="mt-2">
              <button
                type="button"
                className="w-full justify-center bg-custom-gradient inline-flex items-center border-0 py-2 px-4 rounded-lg focus:outline-none text-white text-sm font-medium"
              >
                Contact
              </button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

const NavLinks = ({ items, handleClick, isMobile = false }) => {
  const location = useLocation();

  return items.map((item) => {
    const isActive = location.pathname === item.to;
    return (
      <Link
        key={item.to}
        to={item.to}
        onClick={handleClick}
        className={`${isMobile ? "py-1.5 mr-0" : "mr-6 xl:mr-8"} w-auto cursor-pointer hover:text-[#00A7E1] font-semibold font-sans text-[0.9rem] transition-colors ${
          isActive
            ? "text-[#00A7E1] decoration-2 underline underline-offset-[8px]"
            : "text-gray-700"
        }`}
      >
        {item.name}
      </Link>
    );
  });
};
