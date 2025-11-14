import React, { useState } from "react";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import { navItems } from "../constant/data";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="w-full py-4 lg:py-5 border border-grey-15 bg-grey-10">
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <a href="#">
          <img src="/images/logo.png" alt="logo" width={114} height={34} />
        </a>

        {/* Mobile Menu */}
        <nav className={`navbar ${isOpen ? "active" : ""}`}>
          {/* Close Btn */}
          <button className="absolute top-10 right-10 ring ring-grey-30" onClick={handleClick}>
            <RiCloseLine size={30} />
          </button>

          {/* List */}
          <ul className="text-center space-y-3.5">
            {navItems.map((items) => (
              <li key={items.id} onClick={handleClick}>
                <a
                  href={items.href}
                  className="text-lg hover:text-white transition-colors "
                >
                  {items.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Contact Btn */}
          <button className="primary-btn mt-10">Contact Us</button>
        </nav>

        {/* menu btn  */}
        <button className="lg:hidden" onClick={handleClick}>
          <RiMenuLine size={30} />
        </button>

        {/* Lg Menu */}
        <ul className="max-lg:hidden flex items-center gap-10">
          {navItems.map((items) => (
            <li key={items.id}>
              <a
                href={items.href}
                className="hover:text-white transition-colors text-lg"
              >
                {items.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Lg Contact Btn */}
        <button className="max-lg:hidden primary-btn" >Contact Us</button>
      </div>
    </header>
  );
};

export default Header;
