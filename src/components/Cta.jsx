import React from "react";
import { motion } from "motion/react";
import { fadeInUp, staggerContainer, fadeIn } from "../motion/animation";


const Cta = () => {
  return (
    <motion.section  variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{once:true}}
            className="t-16 py-16 border-y border-grey-15 relative">
      <div className="container grid gap-10 lg:grid-cols-[1fr_0.3fr] items-center">
        {/* Content */}
        <div>
          <motion.h2 variants={fadeInUp}>Begin your real estate journey with us today</motion.h2>
          <motion.p variants={fadeInUp} className="mt-5">
            Discover exceptional homes and smart investment opportunities with
            Estatein. Whether you’re buying, investing, or seeking expert
            guidance, we make every step of your real estate journey seamless
            and effortless. Explore our curated listings or connect with our
            team today. Your perfect property is just a click away.
          </motion.p>
        </div>

        {/* Btn */}
        <motion.button variants={fadeInUp} className="secondary-btn max-w-max ml-auto">Explore Properties</motion.button>
      </div>

      {/* bg image */}
      <motion.div variants={fadeIn} className="absolute bottom-0 left-0 -z-10">
        <img src="/images/shape-2.svg" alt="shape" width={474} height={258} />
      </motion.div>
    </motion.section>
  );
};

export default Cta;
