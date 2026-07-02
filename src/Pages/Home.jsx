import React from "react";
import Navbar from "../Componets/Navbar";
import Product from "./Product";
import HeroSection from "../Componets/HeroSection";
import Categories from "../Componets/Categories";
import ProductSection from "./ProductSection";
import Banner2 from "./Banner2";
import Finishing from "../Componets/Finishing";
import BannersSection from "../Componets/BannersSection";



import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { motion } from "framer-motion";
import "swiper/css/pagination";
import CategorySection from "../Componets/Categories";
import BlogSection from "./Blog";
import Footer from "../Componets/Footer";



const Home = () => {
  return (
    <>
      <Navbar />
    <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          
        }}
        loop={true}
        navigation={true}
        pagination={{ clickable: true }}
      >
        
      </Swiper>

     
      <section className="w-full px-5 md:px-10 py-8">
  <div className="relative h-[500px] rounded-3xl overflow-hidden">

    {/* Swiper Background */}
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      loop={true}
      navigation={true}
      pagination={{ clickable: true }}
      className="h-full"
    >
      <SwiperSlide>
        <img
          src="/Images/banner4.jpg"
          alt="Banner1"
          className="w-full h-[500px] object-cover"
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          src="/Images/banner2.jpg"
          alt="Banner2"
          className="w-full h-[500px] object-cover"
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          src="/Images/banner3.jpg"
          alt="Banner3"
          className="w-full h-[500px] object-cover"
        />
      </SwiperSlide>
    </Swiper>

    {/* Black Overlay */}
    <div className="absolute inset-0 bg-black/40 z-10"></div>

    {/* Hero Content */}
    <div className="absolute inset-0 z-20 flex flex-col justify-center px-10 md:px-20 text-white max-w-xl">
      <h1 className="text-5xl md:text-6xl font-bold leading-tight">
        Find the Perfect Ring Make
      </h1>

      <p className="mt-5 text-lg">
        Get lifted with the 21 Day Facial Gua Sha Challenge!
      </p>

      <button className="mt-8 w-40 h-12 border-2 border-white rounded-lg hover:bg-white hover:text-black duration-300">
        Shop Now
      </button>
    </div>

  </div>

{/* Cards Section */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

  {/* Left Card */}
  <motion.div
    initial={{ x: -150, opacity: 0 }}
    whileInView={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true, amount: 0.3 }}
    className="relative h-[280px] rounded-3xl overflow-hidden bg-cover bg-center"
    style={{
      backgroundImage: "url('/Images/card1.jpg')",
    }}
  >
    <div className="absolute inset-0 bg-white/40"></div>

    <div className="relative p-10">
      <p className="uppercase text-gray-500 text-sm tracking-widest">
        Luxury Necklace
      </p>

      <h2 className="text-5xl font-semibold mt-3">
        Best Friend <br /> Jewelry
      </h2>

      <p className="mt-4 text-gray-600">
        A wide range of exquisite jewelry.
      </p>
    </div>
  </motion.div>

  {/* Right Card */}
  <motion.div
    initial={{ x: 150, opacity: 0 }}
    whileInView={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true, amount: 0.3 }}
    className="relative h-[280px] rounded-3xl overflow-hidden bg-cover bg-center"
    style={{
      backgroundImage: "url('/Images/card2.jpg')",
    }}
  >
    <div className="absolute inset-0 bg-white/40"></div>

    <div className="relative p-10">
      <p className="uppercase text-gray-500 text-sm tracking-widest">
        Our Earrings
      </p>

      <h2 className="text-5xl font-semibold mt-3">
        Diamond <br /> Stud Earrings
      </h2>

      <p className="mt-4 text-gray-600">
        A wide range of exquisite jewelry.
      </p>
    </div>
  </motion.div>

</div>

</section>


<Product />
<HeroSection/>
<Categories/>
<ProductSection/>
<Banner2/>
<Finishing/>
<BannersSection/>
<BlogSection/>
<Footer/>

    </>
  );
};


export default Home;



