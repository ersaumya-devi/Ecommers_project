import React from "react";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { CiHeart } from "react-icons/ci";
import { IoMdContact } from "react-icons/io";

const Navbar = () => {
  return (
    <>
      <div className="outer">
        <div className="flex h-18 justify-between items-center md:px-20 bg-blue-50">
            <img src="../Images/logo.jpg" alt="" />
          <ul className="flex md:gap-10 gap-8 ">
            <li className="hover:text-yellow-500 text-xl">
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-yellow-500 text-xl">
              <Link to="/About">About</Link>
            </li>
            <li className="hover:text-yellow-500 text-xl">
              <Link to="/Shop">Shop</Link>
            </li>
            <li className="hover:text-yellow-500 text-xl">
              <Link to="Products">Products</Link>
            </li>
            <li className="hover:text-yellow-500 text-xl">
              <Link to="/Blog">Blog</Link>
            </li>
            <li className="hover:text-yellow-500 text-xl">
              <Link to="/Contact">Contact</Link>
            </li>
            
          </ul>
          <div className="flex md:gap-5 gap-5 text-2xl">
            <CiSearch/>
         <HiOutlineShoppingBag />
          <CiHeart />
          <IoMdContact />
          </div>
        </div>
        
      </div>
    </>
  );
};

export default Navbar;
