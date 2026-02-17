import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const principles = [
  {
    number: "01",
    title: "Transparency First",
    body: "Every ingredient traced from source to skin. No proprietary blends, no hidden formulas. Your skin deserves honesty.",
  },
  {
    number: "02",
    title: "Science Over Story",
    body: "Clinical evidence, not marketing myths. We invest in peer-reviewed research, not celebrity endorsements.",
  },
  {
    number: "03",
    title: "Less, But Better",
    body: "Fewer products, formulated with precision. We believe in routines that respect your time and your skin's intelligence.",
  },
];

const PrincipleCard = ({
  principle,
  index,
}: {
  principle: (typeof principles)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.span
        className="heading-display text-[100px] md:text-[140px] leading-none text-primary/20 block"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.2 + 0.1, duration: 0.8 }}
      >
        {principle.number}
      </motion.span>
      <motion.h3
        className="heading-display text-2xl md:text-4xl mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.2 + 0.3, duration: 0.6 }}
      >
        {principle.title}
      </motion.h3>
      <motion.p
        className="text-muted-foreground mt-4 text-base md:text-lg leading-relaxed max-w-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.2 + 0.5, duration: 0.6 }}
      >
        {principle.body}
      </motion.p>
    </motion.div>
  );
};

const PhilosophySection = () => {
  return (
    <section className="min-h-[80vh] flex items-center section-padding py-32">
      <div className="max-w-7xl mx-auto w-full">
        <motion.span
          className="label-mono text-primary block mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          OUR PHILOSOPHY
        </motion.span>
        <div className="grid md:grid-cols-3 gap-16 md:gap-12">
          {principles.map((p, i) => (
            <PrincipleCard key={p.number} principle={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
