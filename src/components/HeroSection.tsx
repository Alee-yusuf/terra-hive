import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-products.jpg";

const headline = ["YOUR SKIN", "ISN'T A PROBLEM", "TO SOLVE"];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden section-padding py-24 md:py-32">
      {/* Background image with parallax feel */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img
          src={heroImage}
          alt="Luxury skincare products"
          className="w-full h-full object-cover opacity-20"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {headline.map((line, lineIdx) => (
          <div key={lineIdx} className="overflow-hidden">
            <motion.h1
              className="heading-display text-5xl sm:text-7xl md:text-8xl lg:text-[120px] xl:text-[140px] leading-[0.9]"
              initial={{ y: "100%", rotate: -2 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{
                delay: lineIdx * 0.15 + 0.3,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {line}
            </motion.h1>
          </div>
        ))}

        <motion.p
          className="mt-8 text-lg md:text-2xl text-muted-foreground max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          It's a story we're writing together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mt-12"
        >
          <Link to="/shop">
            <motion.span
              className="group relative inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 label-mono text-xs overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">START CONVERSATION</span>
              <span className="relative z-10 inline-block">→</span>
              <motion.div
                className="absolute inset-0 bg-primary"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          className="w-px h-12 bg-foreground/30 mx-auto"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
        <span className="label-mono text-[9px] text-muted-foreground mt-2 block">SCROLL</span>
      </motion.div>
    </section>
  );
};

export default HeroSection;
