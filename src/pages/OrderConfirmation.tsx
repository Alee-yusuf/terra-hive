import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Package, Truck, MapPin } from "lucide-react";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";

const orderNumber = `TERRAHIVE-${Date.now().toString(36).toUpperCase().slice(-6)}`;

const timeline = [
  { icon: Check, label: "Order Confirmed", date: "Today", active: true },
  { icon: Package, label: "Processing", date: "1-2 working days", active: false },
  { icon: Truck, label: "Shipped", date: "2-3 working days", active: false },
  { icon: MapPin, label: "Delivered", date: "3-5 working days", active: false },
];

const OrderConfirmation = () => {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="pt-24 section-padding pb-32 min-h-[80vh]">
        <div className="max-w-2xl mx-auto text-center">
          {/* Animated checkmark */}
          <motion.div
            className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 15, stiffness: 200 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Check size={32} className="text-secondary-foreground" />
            </motion.div>
          </motion.div>

          <motion.h1
            className="heading-display text-4xl md:text-6xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Order Confirmed
          </motion.h1>

          <motion.p
            className="font-mono text-lg text-primary mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {orderNumber}
          </motion.p>

          <motion.p
            className="text-muted-foreground mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            We've sent a confirmation email to your inbox.
          </motion.p>

          {/* Timeline */}
          <motion.div
            className="text-left max-w-sm mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="label-mono text-[11px] mb-6">WHAT'S NEXT</h3>
            <div className="space-y-0">
              {timeline.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={step.label} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.active
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Icon size={16} />
                      </div>
                      {i < timeline.length - 1 && (
                        <div className="w-px h-8 bg-border" />
                      )}
                    </div>
                    <div className="pt-2">
                      <p className={`text-sm font-medium ${step.active ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.label}
                      </p>
                      <p className="text-xs text-muted-foreground">{step.date}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Shipping Address */}
          <motion.div
            className="text-left border border-border p-6 mb-12 max-w-sm mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span className="label-mono text-[10px] block mb-3">DELIVERING TO</span>
            <p className="text-sm">Olivia Chen</p>
            <p className="text-sm text-muted-foreground">42 Kensington Church Street, Flat 3B</p>
            <p className="text-sm text-muted-foreground">London, W8 4BX</p>
            <p className="text-sm text-muted-foreground">United Kingdom</p>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <Link
              to="/shop"
              className="bg-foreground text-background px-8 py-4 label-mono text-xs hover:bg-primary transition-colors"
            >
              CONTINUE SHOPPING
            </Link>
            <Link
              to="/"
              className="border border-border px-8 py-4 label-mono text-xs hover:bg-muted transition-colors"
            >
              BACK TO HOME
            </Link>
          </motion.div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default OrderConfirmation;
