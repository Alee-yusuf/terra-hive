import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, ArrowRight, ShoppingBag } from "lucide-react";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING_THRESHOLD = 75;

const Cart = () => {
  const { items, removeItem, updateQuantity, itemCount, subtotal, shipping, tax, total } = useCart();
  const progressToFreeShipping = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  if (items.length === 0) {
    return (
      <div className="bg-background text-foreground min-h-screen">
        <Header />
        <main className="pt-24 section-padding min-h-[70vh] flex items-center justify-center">
          <motion.div
            className="text-center max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-6" strokeWidth={1} />
            <h1 className="heading-display text-4xl mb-4">Your Bag Is Empty</h1>
            <p className="text-muted-foreground mb-8">Discover products formulated with intention.</p>
            <Link
              to="/shop"
              className="inline-block bg-foreground text-background px-8 py-4 label-mono text-xs hover:bg-primary transition-colors"
            >
              EXPLORE PRODUCTS
            </Link>
          </motion.div>
        </main>
        <FooterSection />
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="pt-24 section-padding pb-32">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            className="heading-display text-5xl md:text-7xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            YOUR BAG
          </motion.h1>
          <p className="text-muted-foreground mb-12">{itemCount} {itemCount === 1 ? "item" : "items"}</p>

          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-16">
            {/* Cart Items */}
            <div className="space-y-0">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={`${item.product.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="flex gap-6 py-8 border-b border-border"
                  >
                    <Link to={`/product/${item.product.id}`} className="shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-24 h-32 md:w-32 md:h-40 object-cover bg-muted"
                      />
                    </Link>
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Link to={`/product/${item.product.id}`}>
                              <h3 className="text-base font-medium hover:text-primary transition-colors">{item.product.name}</h3>
                            </Link>
                            <span className="label-mono text-[10px] text-muted-foreground">SIZE: {item.size}</span>
                          </div>
                          <span className="font-mono text-sm whitespace-nowrap">£{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-border">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="font-mono text-xs w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id, item.size)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="bg-muted/50 p-8 space-y-6">
                <h2 className="label-mono text-xs">ORDER SUMMARY</h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-mono">£{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-mono">{shipping === 0 ? "FREE" : `£${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">VAT (20%)</span>
                    <span className="font-mono">£{tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between font-semibold">
                    <span>Total</span>
                    <span className="font-mono text-lg">£{total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="w-full flex items-center justify-center gap-2 bg-foreground text-background py-4 label-mono text-xs hover:bg-primary transition-colors"
                >
                  CHECKOUT <ArrowRight size={14} />
                </Link>

                {/* Free shipping progress */}
                <div className="pt-2">
                  {progressToFreeShipping < 100 ? (
                    <>
                      <p className="text-xs text-muted-foreground mb-2">
                        £{(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} away from free shipping
                      </p>
                      <div className="w-full h-1 bg-border overflow-hidden">
                        <motion.div
                          className="h-full bg-primary"
                          initial={{ width: 0 }}
                          animate={{ width: `${progressToFreeShipping}%` }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-secondary font-medium">✓ You've unlocked free shipping!</p>
                  )}
                </div>
              </div>

              <Link to="/shop" className="block text-center mt-6 label-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors">
                ← CONTINUE SHOPPING
              </Link>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default Cart;
