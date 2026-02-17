import { motion } from "framer-motion";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";

const ingredients = [
  {
    name: "Bakuchiol",
    origin: "Psoralea Corylifolia Seeds",
    benefit: "Natural retinol alternative that stimulates collagen without irritation.",
    percentage: "2%",
  },
  {
    name: "Squalane",
    origin: "Olive-Derived",
    benefit: "Biomimetic lipid that mirrors skin's natural sebum for deep hydration.",
    percentage: "15%",
  },
  {
    name: "Niacinamide",
    origin: "Vitamin B3",
    benefit: "Strengthens skin barrier, reduces pore appearance and evens tone.",
    percentage: "10%",
  },
  {
    name: "Hyaluronic Acid",
    origin: "Bio-Fermented",
    benefit: "Multi-weight molecules hydrate at every skin layer.",
    percentage: "1.5%",
  },
  {
    name: "Centella Asiatica",
    origin: "Madagascan Harvest",
    benefit: "Calms inflammation and accelerates skin repair processes.",
    percentage: "5%",
  },
  {
    name: "Vitamin C",
    origin: "Ascorbyl Glucoside",
    benefit: "Stable derivative that brightens and protects against oxidative stress.",
    percentage: "12%",
  },
];

const studies = [
  { stat: "94%", label: "saw improved hydration in 2 weeks" },
  { stat: "87%", label: "reported smoother skin texture" },
  { stat: "91%", label: "noticed reduced redness" },
  { stat: "78%", label: "saw visible pore refinement" },
];

const Science = () => {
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
              THE SCIENCE
            </motion.span>
            <motion.h1
              className="heading-display text-5xl md:text-7xl lg:text-[100px] leading-[0.95] mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              FORMULATED
              <br />
              WITH INTENT
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Every ingredient earns its place. We partner with biochemists and
              dermatologists to create formulas that respect your skin's
              intelligence rather than override it.
            </motion.p>
          </div>
        </section>

        {/* Clinical Results */}
        <section className="section-padding py-20 bg-foreground text-background">
          <div className="max-w-7xl mx-auto">
            <span className="label-mono text-background/40 block mb-12">
              CLINICAL RESULTS
            </span>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {studies.map((study, i) => (
                <motion.div
                  key={study.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="heading-display text-5xl md:text-7xl text-primary block mb-3">
                    {study.stat}
                  </span>
                  <p className="text-background/60 text-sm">{study.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Ingredient Library */}
        <section className="section-padding py-24">
          <div className="max-w-7xl mx-auto">
            <span className="label-mono text-muted-foreground block mb-4">
              INGREDIENT LIBRARY
            </span>
            <h2 className="heading-display text-4xl md:text-6xl mb-16">
              WHAT GOES IN
            </h2>

            <div className="space-y-0">
              {ingredients.map((ing, i) => (
                <motion.div
                  key={ing.name}
                  className="border-t border-border py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start group hover:bg-muted/30 transition-colors px-4 -mx-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="md:col-span-1">
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="text-xl font-medium">{ing.name}</h3>
                    <span className="text-xs text-muted-foreground">
                      {ing.origin}
                    </span>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-muted-foreground text-sm">
                      {ing.benefit}
                    </p>
                  </div>
                  <div className="md:col-span-2 text-right">
                    <span className="font-mono text-primary text-lg">
                      {ing.percentage}
                    </span>
                  </div>
                </motion.div>
              ))}
              <div className="border-t border-border" />
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="section-padding py-24 bg-secondary/20">
          <div className="max-w-3xl mx-auto text-center">
            <span className="label-mono text-muted-foreground block mb-6">
              OUR STANDARDS
            </span>
            <h2 className="heading-display text-3xl md:text-5xl mb-12">
              WHAT WE NEVER USE
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Parabens",
                "Sulphates",
                "Synthetic Fragrance",
                "Mineral Oil",
                "Silicones",
                "Phthalates",
                "Formaldehyde",
                "Triclosan",
              ].map((item) => (
                <span
                  key={item}
                  className="border border-border px-5 py-2.5 text-sm text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default Science;
