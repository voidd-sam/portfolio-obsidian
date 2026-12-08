import { BookText, ChevronRight } from "lucide-react";
import TechIcon from "./helpers/TechIcon";
import { skills } from "@/data/tech";
import { socials } from "@/data/socials";
import SocialIcon from "./helpers/SocialIcon";
import { motion } from "framer-motion";

import { containerVariants, itemVariants } from "@/lib/motionVariants";

const Hero = () => {
  return (
    <section className="flex flex-col justify-center pt-[112px] pb-2" id="home">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6 sm:space-y-8"
      >
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-4 sm:gap-6"
        >
          <div className="shrink-0 transform-gpu overflow-hidden rounded-full">
            <img
              src={`${import.meta.env.BASE_URL}images/sam.webp`}
              alt="profile"
              decoding="async"
              className="block h-[104px] w-[104px] object-cover object-center sm:h-[130px] sm:w-[130px]"
            />
          </div>
          <div className="flex flex-col justify-center gap-3">
            <h1 className="flex items-center gap-2 text-[26px] font-medium tracking-tight text-foreground sm:text-[28px]">
              Sameer Khan
              {/* <BadgeCheck
                color="#ffffff"
                fill="#3b82f6"
                size={22}
                className="shrink-0"
              /> */}
            </h1>
            <div className="flex items-center gap-3 sm:gap-4">
              {socials.map(({ name, icon, darkIcon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-opacity duration-180 hover:opacity-75"
                >
                  <SocialIcon
                    icon={icon}
                    darkIcon={darkIcon}
                    alt={name}
                    className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-5">
          <h1 className="text-[1.6rem] font-normal leading-[1.3] tracking-tight text-foreground sm:text-[30px]">
            Data Engineer/Analyst -{" "}
            <span className="font-light text-[#858585]">
              Yep, that sounds boring.
            </span>
          </h1>
          <p className="text-base font-light leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Anyway...i like creating automated systems, and specialised in{" "}
            <span className="inline items-center gap-2 align-middle">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="bg-card ml-1 inline-flex items-center gap-1.5 rounded-md border border-dashed border-transparent px-2 py-1 text-xs text-foreground sm:px-2.5 sm:text-sm
                >
                  <TechIcon item={skill} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  {skill.name}
                </span>
              ))}
            </span>{" "}
            also exploring Arch Linux & Rust recently for sheer joy.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a href="/contact" className="btn-glass">
              Get in Touch
              <ChevronRight size={14} strokeWidth={2.25} />
            </a>
            <a
              href="/Sameer-CV-DE.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-glass"
            >
              Resume
              <BookText size={15} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
