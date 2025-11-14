import React from "react";
import { CardsItems } from "../constant/data";
import { motion } from "motion/react";
import { fadeInUp, staggerContainer } from "../motion/animation";
import { RiArrowRightUpLine } from "@remixicon/react";

const Cards = () => {
  return (
    <section>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-2.5 border-y border-grey-15 py-3 rounded-2xl lg:grid-cols-4 grid-cols-2 "
      >
        {CardsItems.map((items) => (
          // Card
          <motion.div variants={fadeInUp}
            className="bg-grey-10 ring ring-grey-15 rounded-xl px-3.5 py-4 "
            key={items.id}
          >
            <span className="flex justify-self-end mb-1.5 hover:text-white transition-colors cursor-pointer">
              <RiArrowRightUpLine size={24} />
            </span>
            <div className="max-w-max mx-auto ">
              <img src={items.icon} alt={items.label} width={48} height={48} />
            </div>

            <p className="text-white text-center font-semibold mt-3.5">
              {items.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Cards;
