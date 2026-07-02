import React from "react";
import { FaHeart, FaStar, FaShoppingCart } from "react-icons/fa";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Gold Ring",
    price: "$150.00",
    image: "../Images/ring1.jpg",
    badge: "New",
    rating: 5,
  },
  {
    id: 2,
    name: "Diamond Ring",
    price: "$220.00",
    image: "../Images/ring3.jpg",
    badge: "Sale",
    rating: 4,
  },
  {
    id: 3,
    name: "Silver Bracelet",
    price: "$180.00",
    image: "../Images/bresslet1.jpg",
    badge: "New",
    rating: 5,
  },
  {
    id: 4,
    name: "Pearl Necklace",
    price: "$260.00",
    image: "../Images/neckless1.jpg",
    badge: "Sale",
    rating: 5,
  },
  {
    id: 5,
    name: "Stud Earrings",
    price: "$120.00",
    image: "../Images/yearings1.jpg",
    badge: "New",
    rating: 4,
  },

   {
    id: 6,
    name: "Pearl Necklace",
    price: "$260.00",
    image: "../Images/neckless2.jpg",
    badge: "New",
    rating: 5,
  },
   {
    id: 7,
    name: "Ring",
    price: "$260.00",
    image: " ../Images/ring2.jpg",
    badge: "New",
    rating: 5,
  },
   {
    id: 8,
    name: "Earrings",
    price: "$260.00",
    image: "../Images/yearings4.jpg",
    badge: "New",
    rating: 5,
  },
   {
    id: 9,
    name: "Earrings",
    price: "$260.00",
    image: "../Images/yearing3.jpg",
    badge: "New",
    rating: 5,
  },
   {
    id: 10,
    name: "Pearl Necklace",
    price: "$260.00",
    image: "/Images/necklace1.jpg",
    badge: "Sale",
    rating: 5,
  },
];

const Product = () => {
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
     <section className="max-w-7xl mx-auto px-5 py-5">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center">
        Featured Products
      </h1>

      <p className="text-center text-gray-500 mt-3">
        Discover our latest luxury jewelry collection
      </p>

      {/* Category */}
      <div className="flex justify-center gap-10 mt-8 text-lg font-medium">
        <button className="text-yellow-600 border-b-2 border-yellow-600 pb-1">
          Rings
        </button>
        <button className="hover:text-yellow-600">Bracelets</button>
        <button className="hover:text-yellow-600">Earrings</button>
        <button className="hover:text-yellow-600">Necklaces</button>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-12">
        {products.map((item) => (
          <div
            key={item.id}
            className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl duration-500"
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-72 object-cover group-hover:scale-110 duration-500"
              />

              {/* Badge */}
              <span className="absolute top-4 left-4 bg-yellow-500 text-white text-xs px-3 py-1 rounded-full">
                {item.badge}
              </span>

              {/* Wishlist */}
              <button className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-red-500 hover:text-white duration-300">
                <FaHeart />
              </button>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* Rating */}
              <div className="flex text-yellow-400 mb-2">
                {[...Array(item.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <h2 className="text-lg font-semibold">
                {item.name}
              </h2>

              <p className="text-yellow-600 text-xl font-bold mt-2">
                {item.price}
              </p>

              <button className="mt-5 w-full bg-black text-white py-3 rounded-xl hover:bg-yellow-500 hover:text-black duration-300 flex items-center justify-center gap-2">
                <FaShoppingCart />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>

    </motion.footer>
  );
};

export default Product;