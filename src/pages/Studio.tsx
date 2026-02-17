import { motion } from "framer-motion";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import journalImg1 from "@/assets/journal-1.jpg";
import journalImg2 from "@/assets/journal-2.jpg";
import journalImg3 from "@/assets/journal-3.jpg";

const stories = [
  {
    image: journalImg1,
    category: "BEHIND THE FORMULA",
    title: "The 18-Month Journey to Our Retinal Serum",
    excerpt:
      "How our biochemists iterated through 47 formulations to find the perfect balance of efficacy and gentleness.",
    date: "12 Feb 2026",
  },
  {
    image: journalImg2,
    category: "CONVERSATIONS",
    title: "Dr. Amara Osei on Skin Barrier Science",
    excerpt:
      "A leading dermatologist shares why most skincare routines are doing too much — and what to do instead.",
    date: "28 Jan 2026",
  },
  {
    image: journalImg3,
    category: "RITUAL",
    title: "The Case for a Two-Product Routine",
    excerpt:
      "Less isn't lazy — it's informed. We break down why minimalism works for your skin's microbiome.",
    date: "15 Jan 2026",
  },
];

const values = [
  {
    number: "01",
    title: "Radical Transparency",
    text: "Every percentage, every source, every clinical trial — published and accessible.",
  },
  {
    number: "02",
    title: "Slow Formulation",
    text: "We won't launch until it's right. Our average development cycle is 14 months.",
  },
  {
    number: "03",
    title: "Sustainable by Design",
    text: "Refillable vessels, carbon-neutral shipping, and partnerships with regenerative farms.",
  },
  {
    number: "04",
    title: "Conversation Over Conversion",
    text: "We'd rather you buy less and use it well than chase an ever-growing routine.",
  },
];

const Studio = () => {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="section-padding py-24 md:py-40">
          <div className="max-w-5xl mx-auto">
            <motion.span
              className="label-mono text-primary block mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              THE STUDIO
            </motion.span>
            <motion.h1
              className="heading-display text-5xl md:text-7xl lg:text-[100px] leading-[0.95] mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              STORIES &
              <br />
              PERSPECTIVE
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              A space for honest conversations about skin, science, and the
              culture around beauty. No marketing speak — just what matters.
            </motion.p>
          </div>
        </section>

        {/* Featured Stories */}
        <section className="section-padding pb-24">
          <div className="max-w-7xl mx-auto">
            <span className="label-mono text-muted-foreground block mb-12">
              LATEST
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stories.map((story, i) => (
                <motion.article
                  key={story.title}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="aspect-[3/4] overflow-hidden mb-6">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <span className="label-mono text-primary text-[10px] block mb-2">
                    {story.category}
                  </span>
                  <h3 className="text-xl font-medium mb-2 group-hover:text-primary transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {story.excerpt}
                  </p>
                  <span className="font-mono text-xs text-muted-foreground">
                    {story.date}
                  </span>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Brand Values */}
        <section className="section-padding py-24 bg-foreground text-background">
          <div className="max-w-7xl mx-auto">
            <span className="label-mono text-background/40 block mb-4">
              OUR VALUES
            </span>
            <h2 className="heading-display text-4xl md:text-6xl mb-16 text-background">
              WHAT DRIVES US
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {values.map((v, i) => (
                <motion.div
                  key={v.number}
                  className="border-t border-background/10 pt-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="font-mono text-primary text-sm block mb-3">
                    {v.number}
                  </span>
                  <h3 className="text-2xl font-medium mb-3 text-background">
                    {v.title}
                  </h3>
                  <p className="text-background/60">{v.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / Visit */}
        <section className="section-padding py-24">
          <div className="max-w-3xl mx-auto text-center">
            <span className="label-mono text-muted-foreground block mb-6">
              VISIT US
            </span>
            <h2 className="heading-display text-3xl md:text-5xl mb-6">
              THE TERRA HIVE LAB
            </h2>
            <p className="text-muted-foreground mb-2">
              17 Redchurch Street, Shoreditch
            </p>
            <p className="text-muted-foreground mb-2">London, E2 7DJ</p>
            <p className="text-muted-foreground mb-8">United Kingdom</p>
            <p className="font-mono text-sm text-primary">
              Open Tue–Sat · 10:00–18:00
            </p>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default Studio;
