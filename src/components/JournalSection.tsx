import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import journal1 from "@/assets/journal-1.jpg";
import journal3 from "@/assets/journal-3.jpg";

const articles = [
  {
    image: journal1,
    category: "INGREDIENTS",
    title: "The Clay Renaissance: Why Ancient Minerals Are the Future",
  },
  {
    image: journal3,
    category: "SCIENCE",
    title: "What Your Microbiome Is Really Telling You",
  },
  {
    image: journal1,
    category: "RITUAL",
    title: "The 3-Minute Evening Routine That Changes Everything",
  },
];

const JournalSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="label-mono text-primary block mb-4">JOURNAL</span>
            <h2 className="heading-display text-4xl md:text-5xl">
              Stories Worth
              <br />
              Your Attention
            </h2>
          </div>
          <a href="#" className="nav-link label-mono text-muted-foreground hidden md:block pb-1">
            READ ALL
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <motion.article
              key={i}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative overflow-hidden aspect-[2/3] mb-4">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
                <span className="absolute top-4 right-4 label-mono text-[10px] bg-primary text-primary-foreground px-3 py-1">
                  {article.category}
                </span>
              </div>
              <h3 className="text-lg md:text-xl font-medium tracking-tight leading-tight group-hover:text-primary transition-colors duration-300">
                {article.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JournalSection;
