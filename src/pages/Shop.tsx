import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import { products, getProductsByCategory } from "@/data/products";
import { useCart } from "@/context/CartContext";

const categories = [
  { label: "ALL", value: "all" },
  { label: "FACE", value: "face" },
  { label: "BODY", value: "body" },
  { label: "HAIR", value: "hair" },
  { label: "SETS", value: "sets" },
];

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low → High", value: "price-asc" },
  { label: "Price: High → Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[...Array(5)].map((_, i) => (
      <span key={i} className={`text-xs ${i < Math.floor(rating) ? "text-primary" : "text-border"}`}>★</span>
    ))}
    <span className="font-mono text-[11px] text-muted-foreground ml-1">{rating}</span>
  </div>
);

const ProductCard = ({ product, index }: { product: typeof products[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const { addItem } = useCart();
  const [quickAdd, setQuickAdd] = useState(false);

  return (
    <motion.div
      ref={ref}
      className="group"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 3) * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden bg-muted aspect-[3/4] mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {product.tag && (
            <span className="absolute top-4 left-4 label-mono text-[10px] bg-foreground text-background px-3 py-1">
              {product.tag}
            </span>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
              <span className="label-mono text-sm text-foreground">SOLD OUT</span>
            </div>
          )}
        </div>
      </Link>

      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-base font-medium tracking-tight hover:text-primary transition-colors">{product.name}</h3>
          </Link>
          <span className="font-mono text-sm">£{product.price}</span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-1">{product.description}</p>
        <div className="flex flex-wrap gap-1">
          {product.skinType.map((t) => (
            <span key={t} className="label-mono text-[9px] bg-muted px-2 py-0.5">{t}</span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <StarRating rating={product.rating} />
          <span className="font-mono text-[10px] text-muted-foreground">({product.reviews})</span>
        </div>

        {product.inStock && (
          <div className="relative">
            {!quickAdd ? (
              <button
                onClick={() => setQuickAdd(true)}
                className="w-full py-3 border border-foreground text-foreground label-mono text-[10px] hover:bg-foreground hover:text-background transition-colors"
              >
                QUICK ADD +
              </button>
            ) : (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="space-y-2 overflow-hidden"
              >
                <div className="flex flex-wrap gap-1">
                  {product.sizes.map((s) => (
                    <button
                      key={s.label}
                      onClick={() => {
                        addItem(product, s.label, s.price);
                        setQuickAdd(false);
                      }}
                      className="flex-1 py-2 border border-foreground label-mono text-[9px] hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                    >
                      {s.label} — £{s.price}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setQuickAdd(false)}
                  className="w-full py-1 label-mono text-[9px] text-muted-foreground"
                >
                  CANCEL
                </button>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [showSort, setShowSort] = useState(false);

  let filtered = getProductsByCategory(activeCategory);

  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="pt-24 section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="heading-display text-6xl md:text-8xl lg:text-[120px]">SHOP</h1>
            <p className="text-muted-foreground text-lg mt-4">
              {filtered.length} products — formulated with intention
            </p>
          </motion.div>

          {/* Filters */}
          <div className="sticky top-16 z-30 bg-background/90 backdrop-blur-sm py-4 mb-12 border-b border-border flex items-center justify-between gap-4 overflow-x-auto">
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`label-mono text-[11px] px-4 py-2 transition-colors whitespace-nowrap ${
                    activeCategory === cat.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-foreground hover:text-background"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowSort(!showSort)}
                className="label-mono text-[11px] px-4 py-2 bg-muted hover:bg-foreground hover:text-background transition-colors whitespace-nowrap"
              >
                SORT ↓
              </button>
              {showSort && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute right-0 top-full mt-2 bg-card border border-border shadow-lg z-50 min-w-[200px]"
                >
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setSortBy(opt.value); setShowSort(false); }}
                      className={`block w-full text-left px-4 py-3 text-sm transition-all hover:pl-6 ${
                        sortBy === opt.value ? "text-primary bg-muted" : "hover:bg-muted"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 pb-32">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default Shop;
