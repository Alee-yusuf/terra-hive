import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "97%", label: "SAW VISIBLE IMPROVEMENT" },
  { value: "14", label: "DAYS AVERAGE RESULTS" },
  { value: "0", label: "SYNTHETIC FRAGRANCES" },
];

const IngredientSpotlight = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center bg-foreground text-background overflow-hidden"
    >
      {/* Floating shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full border border-background/5"
          style={{ top: "10%", left: "10%" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full border border-background/5"
          style={{ bottom: "-10%", right: "-5%" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-3 h-3 rounded-full bg-primary/40"
          style={{ top: "30%", right: "20%" }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-2 h-2 rounded-full bg-secondary/40"
          style={{ bottom: "30%", left: "25%" }}
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 text-center section-padding max-w-5xl mx-auto">
        <motion.span
          className="label-mono text-primary block mb-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          INGREDIENT SPOTLIGHT
        </motion.span>

        <motion.h2
          className="heading-display text-5xl sm:text-7xl md:text-8xl lg:text-[120px] text-background mb-4"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          BAKUCHIOL
        </motion.h2>

        <motion.p
          className="text-background/50 text-lg md:text-xl max-w-lg mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          The plant-based retinol alternative that delivers results without irritation. Clinically proven, naturally derived.
        </motion.p>

        <div className="grid grid-cols-3 gap-8 md:gap-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
            >
              <span className="heading-display text-4xl md:text-6xl text-primary block mb-2">
                {stat.value}
              </span>
              <span className="label-mono text-[10px] text-background/40">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IngredientSpotlight;
