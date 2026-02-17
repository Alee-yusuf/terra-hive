import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

const FooterSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail("");
    }
  };

  return (
    <footer className="bg-foreground text-background section-padding pt-32 pb-12">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter */}
        <div className="mb-24">
          <h2 className="heading-display text-4xl md:text-6xl lg:text-[80px] mb-12 text-background">
            STAY IN THE
            <br />
            CONVERSATION
          </h2>

          <form onSubmit={handleSubmit} className="relative max-w-2xl">
            <motion.div
              className="relative"
              animate={{ borderColor: focused ? "hsl(14, 56%, 60%)" : "hsl(0, 0%, 30%)" }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="your.skin@story.com"
                className="w-full bg-transparent border-b-2 border-background/20 py-4 text-lg text-background placeholder:text-background/30 focus:outline-none focus:border-primary transition-colors font-mono"
              />
              <motion.button
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-background/60 hover:text-primary transition-colors"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.9 }}
              >
                {submitted ? (
                  <Check size={20} className="text-secondary" />
                ) : (
                  <ArrowRight size={20} />
                )}
              </motion.button>
            </motion.div>
            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-secondary text-sm mt-2 font-mono"
              >
                Welcome to the conversation ✓
              </motion.p>
            )}
          </form>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
          <div>
            <span className="label-mono text-background/40 block mb-6">SHOP</span>
            <nav className="flex flex-col gap-3">
              <Link to="/shop" className="text-background/60 hover:text-primary transition-colors text-sm">All Products</Link>
              <Link to="/shop" className="text-background/60 hover:text-primary transition-colors text-sm">Face</Link>
              <Link to="/shop" className="text-background/60 hover:text-primary transition-colors text-sm">Body</Link>
              <Link to="/shop" className="text-background/60 hover:text-primary transition-colors text-sm">Hair</Link>
              <Link to="/shop" className="text-background/60 hover:text-primary transition-colors text-sm">Sets</Link>
            </nav>
          </div>
          <div>
            <span className="label-mono text-background/40 block mb-6">LEARN</span>
            <nav className="flex flex-col gap-3">
              <Link to="/science" className="text-background/60 hover:text-primary transition-colors text-sm">Science</Link>
              <Link to="/studio" className="text-background/60 hover:text-primary transition-colors text-sm">Studio</Link>
              <Link to="/science" className="text-background/60 hover:text-primary transition-colors text-sm">Ingredients</Link>
              <Link to="/studio" className="text-background/60 hover:text-primary transition-colors text-sm">Journal</Link>
            </nav>
          </div>
          <div>
            <span className="label-mono text-background/40 block mb-6">HELP</span>
            <nav className="flex flex-col gap-3">
              <span className="text-background/60 text-sm cursor-pointer hover:text-primary transition-colors">FAQ</span>
              <span className="text-background/60 text-sm cursor-pointer hover:text-primary transition-colors">Shipping & Returns</span>
              <span className="text-background/60 text-sm cursor-pointer hover:text-primary transition-colors">Contact Us</span>
              <span className="text-background/60 text-sm cursor-pointer hover:text-primary transition-colors">Size Guide</span>
            </nav>
          </div>
          <div>
            <span className="label-mono text-background/40 block mb-6">CONNECT</span>
            <nav className="flex flex-col gap-3">
              <a href="#" className="text-background/60 hover:text-primary transition-colors text-sm">Instagram</a>
              <a href="#" className="text-background/60 hover:text-primary transition-colors text-sm">TikTok</a>
              <a href="#" className="text-background/60 hover:text-primary transition-colors text-sm">Pinterest</a>
              <a href="mailto:hello@terrahive.store" className="text-background/60 hover:text-primary transition-colors text-sm">Email</a>
            </nav>
          </div>
        </div>

        {/* Address */}
        <div className="mb-16 border-t border-background/10 pt-12">
          <span className="label-mono text-background/40 block mb-4">TERRA HIVE HQ</span>
          <p className="text-background/60 text-sm">17 Redchurch Street, Shoreditch</p>
          <p className="text-background/60 text-sm">London, E2 7DJ</p>
          <p className="text-background/60 text-sm">United Kingdom</p>
          <p className="text-background/40 text-sm mt-2 font-mono text-xs">hello@terrahive.store · +44 (0)20 7946 0958</p>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <span className="label-mono text-background/30 text-[10px]">
              © 2026 Terra Hive — DESIGNED FOR SKIN
            </span>
            <div className="flex gap-4">
              <span className="text-background/20 text-[10px] cursor-pointer hover:text-background/50 transition-colors">Privacy Policy</span>
              <span className="text-background/20 text-[10px] cursor-pointer hover:text-background/50 transition-colors">Terms of Service</span>
              <span className="text-background/20 text-[10px] cursor-pointer hover:text-background/50 transition-colors">Cookie Settings</span>
            </div>
          </div>
          <span className="heading-display text-3xl text-background/10">TERRA HIVE</span>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
