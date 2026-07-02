import React from "react";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaEye,
  FaSyncAlt,
  FaStar,
} from "react-icons/fa";

const products = [
  {
    id: 1,
    category: "BRACELETS",
    name: " Sculpted Link Gold Bracelet  ",
    price: "$23.90",
    image: "/Images/bresslet1.jpg",
    badge: "NEW",
    reviews: 1,
  },
  {
    id: 2,
    category: "EARRINGS",
    name: "Gold Hoop Earrings",
    price: "$28.72",
    oldPrice: "$35.90",
    image: "/Images/yearings5.jpg",
    badge: "NEW",
    discount: "-20%",
    reviews: 5,
  },
  {
    id: 3,
    category: "NECKLACES",
    name: "Gold Pendant Necklace",
    price: "$29.00",
    image: "/Images/neckless2.jpg",
    badge: "NEW",
    reviews: 5,
  },
  {
    id: 4,
    category: "Rings",
    name: "14k Gold Bespoke Signet Ring",
    price: "$29.00",
    image: "/Images/ring3.jpg",
    badge: "NEW",
    reviews: 5,
  },
];

const ProductSection = () => {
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
      <section className="max-w-7xl mx-auto px-5 ">
       {/* Heading */}
      <div className="text-center mt-20">
        <h1 className="text-5xl font-semibold">
          Timeless, Classic and Elegant
        </h1>

        <p className="text-gray-500 mt-6 text-lg max-w-3xl mx-auto leading-8">
          Select various items that harmoniously complement one another,
          allowing you to craft a complete and cohesive style.
        </p>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
        {products.map((item) => (
          <div key={item.id} className="group">
            {/* Image */}
            <div className="relative bg-gray-100 rounded-3xl overflow-hidden">

              <img
                src={item.image}
                alt={item.name}
                className="w-full object-contain p-8 group-hover:scale-105 duration-500"
              />

              {/* Badges */}
              <div className="absolute top-5 left-5 flex gap-2">
                {item.discount && (
                  <span className="bg-orange-500 text-white text-xs px-3 py-1 rounded">
                    {item.discount}
                  </span>
                )}

                <span className="bg-lime-500 text-white text-xs px-3 py-1 rounded">
                  {item.badge}
                </span>
              </div>

              {/* Icons */}
              <div className="absolute top-5 right-5 flex flex-col gap-3 opacity-0 group-hover:opacity-100 duration-300">
                <button className="w-11 h-11 bg-white rounded-full shadow flex justify-center items-center hover:bg-yellow-500 hover:text-white">
                  <FaHeart />
                </button>

                <button className="w-11 h-11 bg-white rounded-full shadow flex justify-center items-center hover:bg-yellow-500 hover:text-white">
                  <FaSyncAlt />
                </button>

                <button className="w-11 h-11 bg-white rounded-full shadow flex justify-center items-center hover:bg-yellow-500 hover:text-white">
                  <FaEye />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="text-center mt-6">

              <p className="text-gray-400 uppercase text-sm">
                {item.category}
              </p>

              <h2 className="text-xl mt-2 font-medium hover:text-yellow-600 cursor-pointer">
                {item.name}
              </h2>

              {/* Rating */}
              <div className="flex justify-center items-center mt-3 gap-1">
                {[...Array(4)].map((_, i) => (
                  <FaStar key={i} className="text-orange-400 text-sm" />
                ))}

                <FaStar className="text-gray-300 text-sm" />

                <span className="text-gray-500 ml-2">
                  {item.reviews} Review(s)
                </span>
              </div>

              {/* Price */}
              <div className="mt-4">

                {item.oldPrice && (
                  <span className="text-gray-400 line-through mr-2">
                    {item.oldPrice}
                  </span>
                )}

                <span className="text-2xl font-bold">
                  {item.price}
                </span>
              </div>

              {/* Button */}
              <button className="mt-6 border border-black px-7 py-3 rounded-full hover:bg-black hover:text-white duration-300">
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>

    </motion.footer>
    
  );
};

export default ProductSection;