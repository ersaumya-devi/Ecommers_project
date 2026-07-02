import React from "react";
import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    image: "/Images/blog3.jpg",
    category: "SUB CATEGORY 1",
    date: "MAY 20, 2025",
    title: "Nullam ullamcorper nisl quis ornare molestie",
    desc: "Suspendisse posuere, diam in bibendum lobortis, turpis ipsum aliquam risus, sit amet dictum ligula lorem non nisl urna pretium elit.",
  },
  {
    id: 2,
    image: "/Images/blog-2.jpg",
    category: "SUB CATEGORY 1",
    date: "MAY 20, 2025",
    title: "Turpis at eleifend leo mi elit Aenean porta ac sed faucibus",
    desc: "Turpis at eleifend leo mi elit Aenean porta ac sed faucibus. Nunc urna Morbi fringilla vitae orci convallis condimentum auctor sit dui.",
  },
  {
    id: 3,
    image: "/Images/blog4.jpg",
    category: "SUB CATEGORY 1",
    date: "MAY 20, 2025",
    title: "Morbi condimentum molestie Nam enim odio sodales",
    desc: "Sed mauris Pellentesque elit Aliquam at lacus interdum nascetur elit ipsum. Enim ipsum hendrerit Suspendisse turpis laoreet.",
  },

  
];

const BlogSection = () => {
  return (
    <motion.section
      initial={{ x: -200, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      className="py-5 px-6 md:px-12 bg-white"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-5xl font-bold text-gray-900">
          Our Latest Blog
        </h2>

        <p className="mt-4 text-lg text-gray-500">
          Adorn Yourself in Glamour: Find Your Perfect Piece Today
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {blogs.map((blog) => (
          <div key={blog.id} className="group cursor-pointer">
            {/* Image */}
            <div className="overflow-hidden rounded-3xl">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-[320px] object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            {/* Category */}
            <p className="mt-8 text-sm uppercase tracking-wider text-gray-400 text-center font-semibold">
              {blog.category}
              <span className="mx-2">-</span>
              {blog.date}
            </p>

            {/* Title */}
            <h3 className="mt-4 text-xl font-semibold text-center leading-snug hover:text-yellow-600 duration-300">
              {blog.title}
            </h3>

            {/* Description */}
            <p className="mt-4 text-gray-500 leading-6 text-center">
              {blog.desc}
            </p>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default BlogSection;