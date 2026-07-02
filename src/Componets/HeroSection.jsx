import React from "react";
import { motion } from "framer-motion"

const HeroSection = () => {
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
      <section className="px-5 md:px-10 py-6">
      <div
        className="relative h-[500px] rounded-3xl overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/Images/banner6.jpg')", 
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-xl ml-8 md:ml-16 text-white">
            <p className="uppercase tracking-[4px] font-semibold mb-5">
              OLIGHT COLLECTION
            </p>

            <h1 className="text-5xl md:text-5xl font-bold leading-tight">
              Discover Your Signature 
             <br />
              Sparkle With New <br />
              Collection
            </h1>

            <p className="mt-8 text-xl text-gray-100 leading-8">
              Exceptional Handcrafted Design to Enhance
              <br />
              The Magnificent Glow
            </p>

            <button className="mt-10 bg-white text-black px-10 py-4 rounded-xl text-lg font-semibold hover:bg-yellow-500 hover:text-white duration-300">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
    </motion.footer>
   
  );
};

export default HeroSection;