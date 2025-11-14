import React from "react";
import Title from "./Title";
import { featuredItems } from "../constant/data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react";
import { motion } from "motion/react";
import { staggerContainer, fadeIn } from "../motion/animation";

const Features = () => {
  return (
    <section className="section">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* Title */}
        <Title
          title="Featured Properties"
          text="Explore our exclusive collection of handpicked properties, each showcasing the finest in modern living and investment potential. Every listing reflects the quality and distinction Estatein is known for. Click “View Details” to learn more."
          link="View All Properties"
        />
        {/* Card wrapper */}
        <motion.div variants={fadeIn}>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            navigation={{
              prevEl: ".prev-btn",
              nextEl: ".next-btn",
            }}
            breakpoints={{
              768: {
                slidesPerView: 1.5,
              },
              1200: {
                slidesPerView: 2.5,
              },
            }}
            loop={true}
            className="mt-10 lg:mt-16"
          >
            {featuredItems.map((item) => (
              // Card
              <SwiperSlide
                key={item.id}
                className="border boder-grey-15 p-6 rounded-xl"
              >
                {/* image */}
                <div>
                  <img
                    src={item.img}
                    alt={item.title}
                    width={354}
                    height={255}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                {/* Content */}
                <div className="mt-3.5 ">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                  <div className="flex items-center flex-wrap gap-1.5 my-5">
                    {item.icons.map((item, index) => (
                      // Box
                      <div
                        key={index}
                        className="ring ring-grey-15 rounded-[28px] flex gap-1.5 p-3 bg-grey-10"
                      >
                        <span>
                          <img
                            src={item.icon}
                            alt="icon"
                            width={20}
                            height={20}
                          />
                        </span>
                        <p className="text-sm">{item.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Price & Btn */}
                  <div className="flex justify-between items-center flex-wrap gap-6">
                    <p className="grid gap-1 font-semibold ">
                      Price{" "}
                      <span className="text-white text-lg">{item.price}</span>
                    </p>

                    <button className="secondary-btn">
                      View All Properties
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
        {/* Navigation Btn */}
        <motion.div variants={fadeIn} className="  flex items-center mt-10 gap-5 justify-between">
          <button className="prev-btn w-12 h-12 ring ring-grey-20 flex items-center justify-center rounded-full hover:bg-grey-10 transition-colors active:bg-grey-15 aspect-square">
            <RiArrowLeftSLine size={30} />
          </button>
          <button className=" next-btn w-12 h-12 ring ring-grey-20 flex items-center justify-center rounded-full hover:bg-grey-10 transition-colors active:bg-grey-15 aspect-square">
            <RiArrowRightSLine size={30} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Features;
