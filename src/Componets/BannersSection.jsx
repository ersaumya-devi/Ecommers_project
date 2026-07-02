import React from "react";
import { motion } from "framer-motion";

const BannersSection = () => {
  return (
    <section className="px-5 md:px-10 -mt-10 space-y-10">

        {/* fIRST BANNER */}
      <motion.div
  initial={{ x: -150, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, amount: 0.5 }}
  className="relative h-[350px] rounded-3xl overflow-hidden bg-cover bg-center mb-8 "
  style={{
    backgroundImage: "url('/Images/banner11.jpg')",
  }}
>
  {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-xl ml-8 md:ml-16 text-white">
            

            <h1 className="text-5xl md:text-5xl font-bold leading-tight">
             About Our Founder            
            </h1>

            <p className="mt-8 text-xl text-gray-100 leading-8">
              Olight commitment to innovation, quality, and detail has
               taken her small start-up to a billion-dollar business - giving
                back over $65M along the way.


            </p>

            <button className="mt-10 bg-white text-black px-5 py-4 rounded-xl 
            text-md font-semibold hover:bg-yellow-500 hover:text-white duration-300">
              Learn More
            </button>
          </div>
        </div>
  
</motion.div>

{/* Second BANNER */}


      <motion.div
  initial={{ x: 150, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, amount: 0.3 }}
  className="relative h-[350px] rounded-3xl overflow-hidden bg-cover bg-center mb-8"
  style={{
    backgroundImage: "url('/Images/banner12.jpg')",
  }}
>
  {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-end">
          <div className="max-w-xl ml-8 md:ml-16 text-white text-right mr-10">
            

            <h1 className="text-5xl md:text-5xl font-bold leading-tight">
             Spring Forward Styles
            
            </h1>

            <p className="mt-8 text-xl text-gray-100 leading-8">
              Refresh your collection with our latest arrivals.
             
            </p>

            <button className="mt-10 bg-white text-black px-5 py-4 rounded-xl 
            text-md font-semibold hover:bg-yellow-500 hover:text-white duration-300">
              Shop More
            </button>
          </div>
        </div>
 

</motion.div>


{/* Third BANNER */}




      <motion.div
  initial={{ y: 150, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, amount: 0.3 }}
  className="relative h-[350px] rounded-3xl overflow-hidden bg-cover bg-center"
  style={{
    backgroundImage: "url('/Images/banner-image.jpg')",
  }}
>
  {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-xl ml-8 text-white text-center">
            

            <h1 className="text-5xl md:text-5xl font-bold leading-tight">
            True Unique Shine Bright
            
            </h1>

            <p className="mt-8 text-xl text-gray-100 leading-8">
              Together, we made a difference. Read our 2025
Philanthropy Impact Report.
             
            </p>

            <button className="mt-10 bg-white text-black px-5 py-4 rounded-xl 
            text-md font-semibold hover:bg-yellow-500 hover:text-white duration-300">
             Learn More
            </button>
          </div>
        </div>
 
  

</motion.div>
    </section>
  );
};

export default BannersSection;