import React from "react";
import { motion } from "framer-motion";

const Banner2 = () => {
  return (
    <section className="px-5 md:px-10 py-6">
      <motion.div
        initial={{ y: 120, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        viewport={{ once: true, amount: 0.3 }}
        className="relative h-[450px] rounded-3xl overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/Images/banner7.jpg')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-xl ml-8 md:ml-16 text-white">
            <h1 className="text-5xl md:text-5xl font-bold leading-tight">
              The beauty of the world <br />
              at your fingertips.
            </h1>

            <p className="mt-8 text-xl text-gray-100 leading-8">
              Refresh your collection with our latest arrivals.
            </p>

            <button
              className="mt-10 bg-white text-black px-5 py-4 rounded-xl
              text-md font-semibold hover:bg-yellow-500 hover:text-white
              duration-300"
            >
              Discover More
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Banner2;