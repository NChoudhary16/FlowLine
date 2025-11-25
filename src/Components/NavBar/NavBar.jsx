// src/components/Navbar.jsx
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/Phosphor.png";
// import { MailLine } from "@remixicon/react";

const Navbar = () => {
  return (
    <nav className="py-5 px-7 w-full sticky top-0">
      <div className="container flex justify-between items-center h-[30px] max-w-7xl mx-auto">
        {/* Logo */}
        <div className="logo flex gap-1 items-center w-[140px]  ">
          <img src={logo} className="w-7 h-7" />
          <span className="text-[16px] text-primary-800 font-semibold">
            FlowLine
          </span>
        </div>

        {/* Links */}
        <div className="flex gap-8 items-center text-[15px] text-primary-900/80">
          <Link to="/" className=" text-md font-semibold hover:text-primary-600 transition">Home</Link>
          <Link to="/features" className=" text-md font-semibold hover:text-primary-600 transition">Features</Link>
          <Link to="/testimonials" className=" text-md font-semibold hover:text-primary-600 transition">Testimonials</Link>
          <Link to="/pricing" className=" text-md font-semibold hover:text-primary-600 transition">Pricing</Link>
          <Link to="/faq" className=" text-md font-semibold hover:text-primary-600 transition">FAQ</Link>
        </div>

        {/* signup */}
        <div className="cart-items flex gap-1.5 items-center justify-center border-2 border-accent-200 rounded-full shadow-md py-1 px-3">
          <button className="px-2 py-1 bg-white outline-none rounded-l-full hover:cursor shadow-sm rounded-full">
            {/* <MailLine className="w-5 h-5 text-purple-600" ></MailLine> */}email
          </button>
          <button className="px-2 py-1 bg-white border-r-2 hover:cursor border-accent-200 shadow-sm rounded-full">Launch with Flowline</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
