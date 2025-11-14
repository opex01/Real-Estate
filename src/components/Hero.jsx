import React from "react";
import { heroStats } from "../constant/data";
import { RiArrowRightUpLongLine } from "@remixicon/react";
import { motion } from "motion/react";
import { fadeInUp, staggerContainer, fadeIn } from "../motion/animation";

const Hero = () => {
  return (
    <section className="max-lg:py-20 ">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{once:true}}
        className="container grid gap-14 lg:grid-cols-2"
      >
        {/* content */}
        <div className=" flex flex-col justify-center md:py-12">
          <motion.h1 variants={fadeInUp} className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Experience the Art of Fine Living with Estatein
          </motion.h1>
          <motion.p variants={fadeInUp} className="max-w-[640px] my-[16px_32px]">
            Your dream of owning the perfect property starts here. Explore our
            curated listings of high-end residences, modern apartments, and
            serene villas designed to elevate your everyday living. With
            Estatein, every home is more than a space — it’s an experience built
            around you.
          </motion.p>

          {/* Btn Wrapper */}
          <div className="flex gap-3.5 flex-wrap">
            <motion.button variants={fadeInUp} className="primary-btn">Learn More</motion.button>
            <motion.button variants={fadeInUp} className="secondary-btn">Browse Properties</motion.button>
          </div>

          {/* stats wrapper */}
          <div className=" grid gap-3 mt-10 lg:mt-12 grid-cols-2 sm:grid-cols-3">
            {heroStats.map((item) => (
              //   Card
              <motion.div variants={fadeInUp}
                key={item.id}
                className={`border border-grey-15 bg-grey-10 py-3.5 px-5 rounded-xl text-center lg:text-left ${
                  item.id === 3 ? "max-sm:col-span-2" : ""
                }`}
              >
                <h3 className="text-white font-semibold text-3xl">
                  {item.value}
                  {item.id === 2 ? "k" : ""}
                </h3>
                <p>{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Banner */}
        <motion.figure variants={fadeIn} className="relative">
          <img
            src="/images/hero-banner.png"
            alt="Hero"
            width={690}
            height={622}
            className="w-full h-full object-cover "
          />

          {/* animated Text */}
          <div className="absolute max-lg:-bottom-16 max-lg:left-1/2 max-lg:-translate-x-1/2 lg:top-10 lg:-left-16 bg-grey-08 rounded-full p-2.5 aspect-square ring ring-grey-15">
            <div className="relative">
              <img
                src="/images/text-shape.svg"
                width={106}
                height={106}
                alt="Animated text"
                className="text-shape"
              />

              <button className=" absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-grey-10 w-14 h-14 flex items-center justify-center ring ring-grey-15 rounded-full hover:text-white transition-colors">
                <RiArrowRightUpLongLine size={24} />
              </button>
            </div>
          </div>
        </motion.figure>
      </motion.div>
    </section>
  );
};

export default Hero;
