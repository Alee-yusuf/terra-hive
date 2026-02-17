import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";

const NotFound = () => {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="pt-24 section-padding min-h-[80vh] flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto">
          <motion.span
            className="heading-display text-[160px] md:text-[220px] leading-none text-primary/20 block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            404
          </motion.span>
          <motion.h1
            className="heading-display text-3xl md:text-5xl -mt-8 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Page Not Found
          </motion.h1>
          <motion.p
            className="text-muted-foreground mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            The page you're looking for has moved, been removed, or never existed.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link
              to="/"
              className="bg-foreground text-background px-8 py-4 label-mono text-xs hover:bg-primary transition-colors"
            >
              BACK TO HOME
            </Link>
            <Link
              to="/shop"
              className="border border-border px-8 py-4 label-mono text-xs hover:bg-muted transition-colors"
            >
              EXPLORE SHOP
            </Link>
          </motion.div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default NotFound;
