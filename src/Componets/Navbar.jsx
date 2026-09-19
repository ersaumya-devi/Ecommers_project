import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { CiHeart } from "react-icons/ci";
import { IoMdContact } from "react-icons/io";

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Cart count update function
    const updateCartCount = () => {
      const cartProducts =
        JSON.parse(localStorage.getItem("cart")) || [];

      setCartCount(cartProducts.length);
    };

    // Page load hone par count
    updateCartCount();

    // Product page se event aane par count update
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener(
        "cartUpdated",
        updateCartCount
      );
    };
  }, []);

  return (
    <>
      <div className="outer">
        <div className="flex h-18 justify-between items-center md:px-20 bg-blue-50">

          {/* Logo */}
          <img src="../Images/logo.jpg" alt="Logo" />

          {/* Navigation Links */}
          <ul className="flex md:gap-10 gap-8">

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
              <Link to="/admin/add-product">
                Add Product
              </Link>
            </li>

            <li className="hover:text-yellow-500 text-xl">
              <Link to="/Blog">Blog</Link>
            </li>

            <li className="hover:text-yellow-500 text-xl">
              <Link to="/Contact">Contact</Link>
            </li>

          </ul>

          {/* Icons */}
          <div className="flex md:gap-5 gap-5 text-2xl">

            {/* Search */}
            <CiSearch />

            {/* Cart */}
            <div className="relative cursor-pointer">
            <HiOutlineShoppingBag />

            {cartCount > 0 && (
              <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </div>


            {/* Wishlist */}
            <CiHeart />

            {/* Contact */}
            <IoMdContact />

          </div>

        </div>
      </div>
    </>
  );
};

export default Navbar;