import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { products, Product } from "@/data/products";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchOverlay = ({ isOpen, onClose }: SearchOverlayProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const search = useCallback((q: string) => {
    if (!q.trim()) {
      setResults([]);
      return;
    }
    const lower = q.toLowerCase();
    const matched = products.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower) ||
        p.fullDescription.toLowerCase().includes(lower) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(lower)) ||
        p.category.toLowerCase().includes(lower) ||
        p.skinType.some((st) => st.toLowerCase().includes(lower))
    );
    setResults(matched);
    setActiveIndex(-1);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setResults([]);
      setActiveIndex(-1);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Keyboard shortcut to open
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, -1));
    }
  };

  const popularSearches = ["Serum", "Bakuchiol", "SPF", "Gift Set", "Dry Skin", "Hair Oil"];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] bg-background/98 backdrop-blur-xl flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between section-padding py-6">
            <span className="heading-display text-xl tracking-tight">Terra Hive</span>
            <motion.button
              onClick={onClose}
              className="text-foreground/60 hover:text-foreground transition-colors p-2"
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <X size={24} strokeWidth={1.5} />
            </motion.button>
          </div>

          {/* Search Input */}
          <div className="section-padding flex-shrink-0">
            <div className="max-w-3xl mx-auto">
              <motion.div
                className="relative"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Search
                  size={20}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-muted-foreground"
                  strokeWidth={1.5}
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    search(e.target.value);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Search products, ingredients, concerns..."
                  className="w-full bg-transparent border-b-2 border-border focus:border-primary pl-8 pr-4 py-4 text-2xl md:text-3xl font-light focus:outline-none transition-colors placeholder:text-muted-foreground/40"
                />
                {query && (
                  <button
                    onClick={() => { setQuery(""); setResults([]); }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 label-mono text-[10px] text-muted-foreground hover:text-foreground"
                  >
                    CLEAR
                  </button>
                )}
              </motion.div>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 overflow-y-auto section-padding pt-8">
            <div className="max-w-3xl mx-auto">
              {!query.trim() ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="label-mono text-[10px] text-muted-foreground block mb-6">POPULAR SEARCHES</span>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((term) => (
                      <motion.button
                        key={term}
                        onClick={() => { setQuery(term); search(term); }}
                        className="px-4 py-2.5 border border-border text-sm hover:bg-foreground hover:text-background hover:border-foreground transition-colors"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        {term}
                      </motion.button>
                    ))}
                  </div>

                  <div className="mt-12">
                    <span className="label-mono text-[10px] text-muted-foreground block mb-6">TRENDING</span>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {products.filter(p => p.tag === "BEST SELLER").slice(0, 3).map((p, i) => (
                        <Link
                          key={p.id}
                          to={`/product/${p.id}`}
                          onClick={onClose}
                          className="group"
                        >
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                          >
                            <div className="aspect-square overflow-hidden bg-muted mb-3">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <p className="text-sm font-medium group-hover:text-primary transition-colors">{p.name}</p>
                            <p className="font-mono text-xs text-muted-foreground">£{p.price}</p>
                          </motion.div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : results.length === 0 ? (
                <motion.div
                  className="text-center py-20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p className="text-muted-foreground mb-2">No results for "{query}"</p>
                  <p className="text-sm text-muted-foreground/60">Try searching for a product name, ingredient, or skin concern.</p>
                </motion.div>
              ) : (
                <div>
                  <span className="label-mono text-[10px] text-muted-foreground block mb-4">
                    {results.length} RESULT{results.length !== 1 ? "S" : ""}
                  </span>
                  <div className="space-y-0">
                    {results.map((product, i) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        <Link
                          to={`/product/${product.id}`}
                          onClick={onClose}
                          className={`flex items-center gap-5 py-4 border-b border-border group transition-colors ${
                            activeIndex === i ? "bg-muted/50" : "hover:bg-muted/30"
                          }`}
                        >
                          <div className="w-16 h-20 flex-shrink-0 overflow-hidden bg-muted">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="text-base font-medium group-hover:text-primary transition-colors">
                                {product.name}
                              </h3>
                              {product.tag && (
                                <span className="label-mono text-[8px] bg-foreground text-background px-2 py-0.5">
                                  {product.tag}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">{product.description}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="font-mono text-xs">£{product.price}</span>
                              <span className="text-[10px] text-muted-foreground/60">·</span>
                              <span className="label-mono text-[9px] text-muted-foreground">{product.category.toUpperCase()}</span>
                            </div>
                          </div>
                          <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
