import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
} from "react-icons/fa";

const Footer = () => {
  return (
     <motion.footer
      initial={{ y: 120, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.9,
        ease: "easeOut",
      }}
      viewport={{ once: true, amount: 0.2 }}
      className="bg-white pt-10 pb-8"
    >
     <footer className="bg-white pt-10 pb-8">

      {/* Top Images */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">

          <img
            src="/Images/footer-1.jpg"
            alt=""
            className="rounded-3xl h-72 w-full object-cover hover:scale-105 duration-300"
          />

          <img
            src="/Images/footer-2.jpg"
            alt=""
            className="rounded-3xl h-72 w-full object-cover hover:scale-105 duration-300"
          />

          <img
            src="/Images/footer-3.jpg"
            alt=""
            className="rounded-3xl h-72 w-full object-cover hover:scale-105 duration-300"
          />

          <img
            src="/Images/footer-4.jpg"
            alt=""
            className="rounded-3xl h-72 w-full object-cover hover:scale-105 duration-300"
          />

          <img
            src="/Images/footer-5.jpg"
            alt=""
            className="rounded-3xl h-72 w-full object-cover hover:scale-105 duration-300"
          />

        </div>

        {/* Footer Content */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Logo */}

          <div>
            <img
              src="/Images/logo.jpg"
              alt=""
              className="w-40 mb-6"
            />

            <p className="text-gray-600 leading-9">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="flex gap-3 mt-5">

              <div className="w-12 h-12 rounded-full bg-gray-100 flex justify-center items-center hover:bg-yellow-500 hover:text-white duration-300 cursor-pointer">
                <FaFacebookF />
              </div>

              <div className="w-12 h-12 rounded-full bg-gray-100 flex justify-center items-center hover:bg-yellow-500 hover:text-white duration-300 cursor-pointer">
                <FaTwitter />
              </div>

              <div className="w-12 h-12 rounded-full bg-gray-100 flex justify-center items-center hover:bg-yellow-500 hover:text-white duration-300 cursor-pointer">
                <FaGooglePlusG />
              </div>

            </div>

          </div>

          {/* Shop */}

          <div>
            <h2 className="text-3xl font-semibold mb-6">
              Shop Online
            </h2>

            <ul className="space-y-3 text-gray-600">
              <li className="hover:text-yellow-600 cursor-pointer">
                Jewellery Materials
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Sizing Children's Jewellery
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Delivery & Returns
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Order Tracking
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                FAQs
              </li>
            </ul>
          </div>

          {/* Categories */}

          <div>
            <h2 className="text-3xl font-semibold mb-6">
              Categories
            </h2>

            <ul className="space-y-3 text-gray-600">
              <li className="hover:text-yellow-600 cursor-pointer">
                Rings
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Accessories
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Earrings
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Gold Buckle
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Bracelets
              </li>
            </ul>
          </div>

          {/* Information */}

          <div>
            <h2 className="text-3xl font-semibold mb-6">
              Information
            </h2>

            <ul className="space-y-3 text-gray-600">
              <li className="hover:text-yellow-600 cursor-pointer">
                Order Tracking
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Terms & Conditions
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                Tutorials
              </li>
              <li className="hover:text-yellow-600 cursor-pointer">
                FAQ
              </li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h2 className="text-3xl font-semibold mb-6">
              Need Help?
            </h2>

            <div className="space-y-3 text-gray-600 leading-8">

              <p>
                Head Office: Lucknow, India <br />
               
              </p>

              <p>Tel: 8931035635</p>

              <p>Email: Saumya Devi2003@gmail.com</p>

            </div>

          </div>

        </div>

      </div>


       {/* Bottom Footer */}
      <div className="border-t border-gray-700 py-2 mt-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3 text-gray-300">
          <p className="text-gray-700">© 2026 Your Company. All Rights Reserved.</p>

          <p className="text-gray-700">
            Designed By:- <span className="text-yellow-600">Saumya Devi❤️</span>
          </p>
        </div>
      </div>

    </footer>

    </motion.footer>
  );
};

export default Footer;