import React from "react";
import { motion } from "framer-motion";


const collections = [
  {
    id: 1,
    title: "One-Of-A-Kinds",
    desc: "Featuring unique and hand-sourced gemstones from all over the world.",
    image: "/Images/hand4.jpg",
  },
  {
    id: 2,
    title: "High Tide Looks",
    desc: "Featuring unique and hand-sourced gemstones from all over the world.",
    image: "/Images/hand5.jpg",
  },
  {
    id: 3,
    title: "New Organic Dôme",
    desc: "Featuring unique and hand-sourced gemstones from all over the world.",
    image: "/Images/hand3.jpg",
  },
];

const Finishing = () => {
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
      <section className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-5xl font-bold text-center">The Finishing Touch</h1>
      <p className="text-gray-500 text-lg text-center mt-4">
        Discover the perfect finishing touches for your jewelry pieces.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 py-10">
      
       
       
        {collections.map((item) => (
          <div key={item.id} className="group">
            
            {/* Image */}
            <div className="overflow-hidden rounded-[35px]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[520px] object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="text-center mt-8">
              <h2 className="text-4xl font-medium">
                {item.title}
              </h2>

              <p className="text-gray-500 text-lg mt-4 leading-8 px-5">
                {item.desc}
              </p>

              <button className="mt-8 text-xl font-semibold border-b-2 border-black pb-1 hover:text-yellow-600 hover:border-yellow-600 transition">
                See More Products
              </button>
            </div>
          </div>
        ))}
      </div>
      
    </section>

    </motion.footer>
  );
};

export default Finishing;