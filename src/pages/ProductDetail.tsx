import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronDown, Minus, Plus, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import { getProductById, products } from "@/data/products";
import { useCart } from "@/context/CartContext";

const StarRating = ({ rating, reviews }: { rating: number; reviews: number }) => (
  <div className="flex items-center gap-2">
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`text-sm ${i < Math.floor(rating) ? "text-primary" : "text-border"}`}>★</span>
      ))}
    </div>
    <span className="font-mono text-xs text-muted-foreground">{rating} ({reviews} reviews)</span>
  </div>
);

const AccordionItem = ({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-5">
        <span className="text-sm font-semibold tracking-tight">{title}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown size={16} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-sm text-muted-foreground leading-relaxed">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-display text-4xl mb-4">Product Not Found</h1>
          <Link to="/shop" className="nav-link label-mono text-primary">← BACK TO SHOP</Link>
        </div>
      </div>
    );
  }

  const currentPrice = product.sizes[selectedSize]?.price || product.price;
  const recommended = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAddToBag = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, product.sizes[selectedSize].label, currentPrice);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="pt-24 section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <Link to="/shop" className="inline-flex items-center gap-2 label-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft size={14} /> BACK TO SHOP
          </Link>

          {/* Product Layout */}
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20">
            {/* Image */}
            <motion.div
              className="relative overflow-hidden bg-muted aspect-[3/4] lg:aspect-auto lg:min-h-[80vh]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.tag && (
                <span className="absolute top-6 left-6 label-mono text-xs bg-foreground text-background px-4 py-2">
                  {product.tag}
                </span>
              )}
            </motion.div>

            {/* Info (Sticky) */}
            <motion.div
              className="lg:sticky lg:top-28 lg:self-start space-y-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div>
                <h1 className="heading-display text-3xl md:text-5xl mb-2">{product.name}</h1>
                <span className="font-mono text-2xl text-primary">£{currentPrice}</span>
              </div>

              <StarRating rating={product.rating} reviews={product.reviews} />

              <p className="text-muted-foreground text-base leading-relaxed">{product.fullDescription}</p>

              {/* Size Selector */}
              <div>
                <span className="label-mono text-[11px] block mb-3">SIZE</span>
                <div className="flex gap-2">
                  {product.sizes.map((s, i) => (
                    <button
                      key={s.label}
                      onClick={() => setSelectedSize(i)}
                      className={`flex-1 py-3 border text-sm font-medium transition-colors ${
                        selectedSize === i
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      {s.label} — £{s.price}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity + Add to Bag */}
              <div className="flex gap-4">
                <div className="flex items-center border border-border">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-muted transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="font-mono text-sm w-12 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-muted transition-colors">
                    <Plus size={14} />
                  </button>
                </div>

                <motion.button
                  onClick={handleAddToBag}
                  className={`flex-1 py-4 label-mono text-xs transition-colors ${
                    added
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-foreground text-background hover:bg-primary"
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  {added ? "ADDED ✓" : "ADD TO BAG"}
                </motion.button>

                <motion.button
                  onClick={() => setWishlisted(!wishlisted)}
                  className="p-4 border border-border hover:border-primary transition-colors"
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart
                    size={18}
                    className={wishlisted ? "fill-primary text-primary" : "text-foreground"}
                  />
                </motion.button>
              </div>

              {/* Accordion */}
              <div className="pt-4">
                <AccordionItem title="Key Ingredients" defaultOpen>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing) => (
                      <span key={ing} className="label-mono text-[10px] bg-muted px-3 py-1.5">{ing}</span>
                    ))}
                  </div>
                </AccordionItem>
                <AccordionItem title="How to Use">
                  <ol className="space-y-2">
                    {product.howToUse.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono text-primary text-xs mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </AccordionItem>
                <AccordionItem title="Shipping & Returns">
                  <p>Free UK delivery on orders over £75. Standard delivery 2-4 working days (£4.95). Express next-day delivery available (£9.95). Free returns within 30 days.</p>
                </AccordionItem>
              </div>
            </motion.div>
          </div>

          {/* Recommended */}
          {recommended.length > 0 && (
            <section className="py-32">
              <h2 className="heading-display text-3xl md:text-4xl mb-12">Complete Your Routine</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {recommended.map((p) => (
                  <Link key={p.id} to={`/product/${p.id}`} className="group">
                    <div className="overflow-hidden bg-muted aspect-[3/4] mb-3">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    </div>
                    <h3 className="text-sm font-medium group-hover:text-primary transition-colors">{p.name}</h3>
                    <span className="font-mono text-xs text-muted-foreground">£{p.price}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default ProductDetail;
