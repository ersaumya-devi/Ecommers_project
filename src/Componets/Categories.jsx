import React from "react";
import { motion } from "framer-motion"

const categories = [
  {
    id: 1,
    name: "Rings",
    image: "/Images/Rings.jpg",
  },
  {
    id: 2,
    name: "Earrings",
    image: "/Images/Earings.jpg",
  },
  {
    id: 3,
    name: "Gold Buckle",
    image: "/Images/Gold-buckle.jpg",
  },
  {
    id: 4,
    name: "Chokers",
    image: "/Images/Cockers.jpg",
  },
  {
    id: 5,
    name: "Cufflinks",
    image: "/Images/Cuffilinks.jpg",
  },
  {
    id: 6,
    name: "Necklaces",
    image: "/Images/Necklaces.jpg",
  },
  {
    id: 7,
    name: "Gold Bangles",
    image: "/Images/Gold-bangles.jpg",
  },
];

const CategorySection = () => {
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
      {/* Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">

        {categories.map((item) => (
          <div
            key={item.id}
            className="text-center cursor-pointer group"
          >
            <div className="overflow-hidden rounded-3xl bg-gray-100">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-52 object-cover group-hover:scale-110 duration-500"
              />
            </div>

            <h2 className="text-xl font-medium mt-5 group-hover:text-yellow-600 duration-300">
              {item.name}
            </h2>
          </div>
        ))}

      </div>

     
    </section>

    </motion.footer>
    
  );
};

export default CategorySection;