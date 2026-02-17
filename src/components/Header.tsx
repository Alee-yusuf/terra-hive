import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import SearchOverlay from "@/components/SearchOverlay";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "SHOP", href: "/shop" },
  { label: "SCIENCE", href: "/science" },
  { label: "STUDIO", href: "/studio" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard shortcut: Cmd/Ctrl + K
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center transition-all duration-500"
        style={{ height: scrolled ? 60 : 80 }}
      >
        <div
          className={`flex w-full items-center justify-between transition-all duration-500 section-padding ${
            scrolled
              ? "mx-auto max-w-[1200px] rounded-full bg-background/80 px-8 backdrop-blur-lg border border-border"
              : "bg-background/60 backdrop-blur-sm"
          }`}
          style={{ height: scrolled ? 52 : 80 }}
        >
          <Link to="/" className="group flex items-center gap-2">
            <img
              src={logo}
              alt="Terra Hive logo"
              className="h-9 w-9 object-contain"
            />
            <span className="heading-display text-xl tracking-tight">
              {"TERRA HIVE".split("").map((letter, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  whileHover={{ x: 2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="nav-link label-mono text-foreground/80 hover:text-foreground transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
            <motion.button
              aria-label="Search (⌘K)"
              className="text-foreground/60 hover:text-foreground transition-colors"
              onClick={() => setSearchOpen(true)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Search size={18} strokeWidth={1.5} />
            </motion.button>
          </nav>

          <div className="flex items-center gap-4">
            <motion.div className="hidden md:block">
              <Link
                to="/shop"
                className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 label-mono text-xs hover:bg-accent transition-colors"
              >
                SKIN QUIZ
              </Link>
            </motion.div>

            <Link to="/cart" className="relative text-foreground/60 hover:text-foreground transition-colors" aria-label="Bag">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <AnimatePresence mode="wait">
                <motion.span
                  key={itemCount}
                  initial={{ scale: 1.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="absolute -top-1 -right-2 bg-primary text-primary-foreground font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              </AnimatePresence>
            </Link>

            {/* Mobile search */}
            <button
              className="md:hidden text-foreground/60 hover:text-foreground transition-colors"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>

            <button
              className="md:hidden text-foreground/60 hover:text-foreground transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-8"
          >
            {navItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={item.href}
                  className="heading-display text-4xl"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link
                to="/cart"
                className="heading-display text-4xl"
                onClick={() => setMobileOpen(false)}
              >
                BAG ({itemCount})
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Header;
