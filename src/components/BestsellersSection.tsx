import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

const bestsellers = products.filter((p) => p.tag === "BEST SELLER" || p.tag === "CULT FAVE" || p.tag === "NEW").slice(0, 6);

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <span key={i} className={`text-xs ${i < Math.floor(rating) ? "text-primary" : "text-border"}`}>★</span>
    ))}
    <span className="font-mono text-[11px] text-muted-foreground ml-1">{rating}</span>
  </div>
);

const ProductCard = ({ product, index }: { product: typeof bestsellers[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const { addItem } = useCart();

  return (
    <motion.div
      ref={ref}
      className="group flex-shrink-0 w-[300px] md:w-[340px] cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden bg-muted aspect-[3/4] mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.tag && (
            <span className="absolute top-4 left-4 label-mono text-[10px] bg-foreground text-background px-3 py-1">
              {product.tag}
            </span>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-foreground/90 text-background p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem(product, product.sizes[0].label, product.sizes[0].price);
              }}
              className="label-mono text-[10px]"
            >
              QUICK ADD →
            </button>
          </div>
        </div>
      </Link>

      <div className="flex items-start justify-between">
        <div>
          <Link to={`/product/${product.id}`}>
            <h3 className="text-base font-medium tracking-tight hover:text-primary transition-colors">{product.name}</h3>
          </Link>
          <StarRating rating={product.rating} />
          <span className="font-mono text-[10px] text-muted-foreground">({product.reviews})</span>
        </div>
        <span className="font-mono text-sm text-foreground">£{product.price}</span>
      </div>
    </motion.div>
  );
};

const BestsellersSection = () => {
  return (
    <section className="py-32 overflow-hidden">
      <div className="section-padding mb-12">
        <div className="max-w-7xl mx-auto flex items-end justify-between">
          <div>
            <span className="label-mono text-primary block mb-4">BESTSELLERS</span>
            <h2 className="heading-display text-4xl md:text-6xl">
              What People
              <br />
              Keep Coming
              <br />
              Back For
            </h2>
          </div>
          <Link to="/shop" className="nav-link label-mono text-muted-foreground hidden md:block pb-1">
            VIEW ALL
          </Link>
        </div>
      </div>

      <div
        className="flex gap-6 overflow-x-auto pl-6 md:pl-20 pr-6 pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {bestsellers.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
};

export default BestsellersSection;
