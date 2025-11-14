import React from "react";
import Title from "./Title";
import { howItWorksItems } from "../constant/data";
import { motion } from "motion/react";
import { fadeInUp, staggerContainer, fadeIn } from "../motion/animation";
const HowItWorks = () => {
  return (
    <section className="section">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* title */}
        <Title
          title="Your Journey Through the Estatein Experience"
          text="At Estatein, we’ve redefined the property journey — combining luxury, innovation, and simplicity to create a seamless experience tailored to you. Our modern, tech-driven approach ensures every step — from discovering exclusive listings to securing your dream property — feels effortless, transparent, and enjoyable.
          Here’s how we make it all happen, step by step."
        />
        {/* Card Wrapper */}
        <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-3 ">
          {howItWorksItems.map((item) => (
            // card
            <motion.div variants={fadeInUp}
              key={item.id}
              className="border border-grey-15 p-5 bg-gradient-to-br from-purple-500/20 to-20%"
            >
              <p className="border-b  border-grey-15 pb-3 text-neutral-400">
                {item.step}
              </p>
              <div className="mt-4 ">
                <h4>{item.title}</h4>
                <p className="mt-3.5 ">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HowItWorks;
