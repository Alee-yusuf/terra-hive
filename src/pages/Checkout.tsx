import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowLeft, ArrowRight, Lock, AlertCircle } from "lucide-react";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import { useCart } from "@/context/CartContext";

const steps = ["Shipping", "Payment", "Review"];

const formatCardNumber = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
};

const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
  return digits;
};

interface FormErrors {
  [key: string]: string;
}

const Checkout = () => {
  const { items, subtotal, shipping, tax, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [form, setForm] = useState({
    email: "olivia.chen@email.co.uk",
    firstName: "Olivia",
    lastName: "Chen",
    address1: "42 Kensington Church Street",
    address2: "Flat 3B",
    city: "London",
    county: "Greater London",
    postcode: "W8 4BX",
    country: "United Kingdom",
    phone: "+44 7911 234567",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    cardName: "",
    saveInfo: true,
  });

  const updateForm = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateShipping = (): boolean => {
    const errs: FormErrors = {};
    if (!form.email.includes("@")) errs.email = "Valid email required";
    if (!form.firstName.trim()) errs.firstName = "Required";
    if (!form.lastName.trim()) errs.lastName = "Required";
    if (!form.address1.trim()) errs.address1 = "Required";
    if (!form.city.trim()) errs.city = "Required";
    if (!form.postcode.trim()) errs.postcode = "Required";
    if (!form.phone.trim()) errs.phone = "Required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = (): boolean => {
    const errs: FormErrors = {};
    if (form.cardNumber.replace(/\s/g, "").length < 16) errs.cardNumber = "Enter 16-digit card number";
    if (!form.cardName.trim()) errs.cardName = "Required";
    if (form.cardExpiry.replace(/\D/g, "").length < 4) errs.cardExpiry = "MM/YY required";
    if (form.cardCvc.length < 3) errs.cardCvc = "3-digit CVC required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 0 && validateShipping()) setCurrentStep(1);
    else if (currentStep === 1 && validatePayment()) setCurrentStep(2);
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      clearCart();
      navigate("/order-confirmation");
    }, 2000);
  };

  const InputField = ({ label, field, type = "text", placeholder = "", readOnly = false, mono = false }: {
    label: string; field: string; type?: string; placeholder?: string; readOnly?: boolean; mono?: boolean;
  }) => (
    <div>
      <label className="label-mono text-[10px] block mb-2">{label}</label>
      <input
        type={type}
        value={form[field as keyof typeof form] as string}
        onChange={(e) => {
          let val = e.target.value;
          if (field === "cardNumber") val = formatCardNumber(val);
          if (field === "cardExpiry") val = formatExpiry(val);
          if (field === "cardCvc") val = val.replace(/\D/g, "").slice(0, 4);
          updateForm(field, val);
        }}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`w-full bg-transparent border px-4 py-3 text-sm focus:outline-none transition-all ${
          errors[field] ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
        } ${readOnly ? "bg-muted" : ""} ${mono ? "font-mono" : ""}`}
      />
      <AnimatePresence>
        {errors[field] && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="flex items-center gap-1 text-destructive text-xs mt-1.5"
          >
            <AlertCircle size={12} /> {errors[field]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  if (items.length === 0) {
    return (
      <div className="bg-background text-foreground min-h-screen">
        <Header />
        <main className="pt-24 section-padding min-h-[70vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="heading-display text-3xl mb-4">No items to checkout</h1>
            <Link to="/shop" className="label-mono text-primary text-xs">← BACK TO SHOP</Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="pt-24 section-padding pb-32">
        <div className="max-w-5xl mx-auto">
          {/* Progress */}
          <div className="flex items-center justify-center gap-0 mb-16">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center">
                <button
                  onClick={() => { if (i < currentStep) setCurrentStep(i); }}
                  className="flex items-center gap-2 cursor-pointer disabled:cursor-default"
                  disabled={i > currentStep}
                >
                  <motion.div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono transition-colors ${
                      i < currentStep
                        ? "bg-primary text-primary-foreground"
                        : i === currentStep
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground"
                    }`}
                    layout
                  >
                    {i < currentStep ? <Check size={14} /> : i + 1}
                  </motion.div>
                  <span className={`label-mono text-[11px] ${i <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>
                    {step}
                  </span>
                </button>
                {i < steps.length - 1 && (
                  <div className="w-16 md:w-24 h-px mx-4 overflow-hidden bg-border">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: "0%" }}
                      animate={{ width: i < currentStep ? "100%" : "0%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-16">
            {/* Form */}
            <div>
              <AnimatePresence mode="wait">
                {/* Step 1: Shipping */}
                {currentStep === 0 && (
                  <motion.div
                    key="shipping"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h2 className="heading-display text-2xl mb-6">Shipping Information</h2>

                    <InputField label="EMAIL" field="email" type="email" />

                    <div className="grid grid-cols-2 gap-4">
                      <InputField label="FIRST NAME" field="firstName" />
                      <InputField label="LAST NAME" field="lastName" />
                    </div>

                    <InputField label="ADDRESS LINE 1" field="address1" />
                    <InputField label="ADDRESS LINE 2 (OPTIONAL)" field="address2" />

                    <div className="grid grid-cols-2 gap-4">
                      <InputField label="CITY" field="city" />
                      <InputField label="COUNTY" field="county" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <InputField label="POSTCODE" field="postcode" />
                      <InputField label="COUNTRY" field="country" readOnly />
                    </div>

                    <InputField label="PHONE" field="phone" />

                    <motion.button
                      onClick={handleNextStep}
                      className="w-full flex items-center justify-center gap-2 bg-foreground text-background py-4 label-mono text-xs hover:bg-primary transition-colors mt-4"
                      whileTap={{ scale: 0.98 }}
                    >
                      CONTINUE TO PAYMENT <ArrowRight size={14} />
                    </motion.button>
                  </motion.div>
                )}

                {/* Step 2: Payment */}
                {currentStep === 1 && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6"
                  >
                    <h2 className="heading-display text-2xl mb-6">Payment Details</h2>

                    <div className="flex gap-2 mb-6">
                      {["Apple Pay", "Google Pay", "Card"].map((method, i) => (
                        <motion.button
                          key={method}
                          className={`flex-1 py-3 border text-sm label-mono text-[10px] transition-colors ${
                            i === 2 ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-foreground"
                          }`}
                          whileTap={{ scale: 0.97 }}
                        >
                          {method}
                        </motion.button>
                      ))}
                    </div>

                    <InputField label="CARD NUMBER" field="cardNumber" placeholder="4242 4242 4242 4242" mono />
                    <InputField label="NAME ON CARD" field="cardName" placeholder="OLIVIA CHEN" />

                    <div className="grid grid-cols-2 gap-4">
                      <InputField label="EXPIRY" field="cardExpiry" placeholder="MM / YY" mono />
                      <InputField label="CVC" field="cardCvc" placeholder="123" mono />
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2">
                      <Lock size={12} />
                      <span>Secure checkout — your payment details are encrypted</span>
                    </div>

                    <div className="flex gap-4 mt-4">
                      <motion.button
                        onClick={() => setCurrentStep(0)}
                        className="flex items-center gap-2 px-6 py-4 border border-border label-mono text-xs hover:bg-muted transition-colors"
                        whileTap={{ scale: 0.97 }}
                      >
                        <ArrowLeft size={14} /> BACK
                      </motion.button>
                      <motion.button
                        onClick={handleNextStep}
                        className="flex-1 flex items-center justify-center gap-2 bg-foreground text-background py-4 label-mono text-xs hover:bg-primary transition-colors"
                        whileTap={{ scale: 0.98 }}
                      >
                        REVIEW ORDER <ArrowRight size={14} />
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Review */}
                {currentStep === 2 && (
                  <motion.div
                    key="review"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-8"
                  >
                    <h2 className="heading-display text-2xl mb-6">Review Your Order</h2>

                    {/* Shipping info */}
                    <motion.div
                      className="border border-border p-6"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="label-mono text-[10px]">SHIPPING TO</span>
                        <button onClick={() => setCurrentStep(0)} className="label-mono text-[10px] text-primary hover:text-accent transition-colors">EDIT</button>
                      </div>
                      <p className="text-sm">{form.firstName} {form.lastName}</p>
                      <p className="text-sm text-muted-foreground">{form.address1}</p>
                      {form.address2 && <p className="text-sm text-muted-foreground">{form.address2}</p>}
                      <p className="text-sm text-muted-foreground">{form.city}, {form.postcode}</p>
                      <p className="text-sm text-muted-foreground">{form.country}</p>
                    </motion.div>

                    {/* Payment info */}
                    <motion.div
                      className="border border-border p-6"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="label-mono text-[10px]">PAYMENT</span>
                        <button onClick={() => setCurrentStep(1)} className="label-mono text-[10px] text-primary hover:text-accent transition-colors">EDIT</button>
                      </div>
                      <p className="text-sm font-mono">•••• •••• •••• {form.cardNumber.replace(/\s/g, "").slice(-4) || "4242"}</p>
                      <p className="text-xs text-muted-foreground mt-1">{form.cardName || "OLIVIA CHEN"}</p>
                    </motion.div>

                    {/* Items */}
                    <motion.div
                      className="border border-border p-6"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <span className="label-mono text-[10px] block mb-4">ITEMS ({items.length})</span>
                      {items.map((item) => (
                        <div key={`${item.product.id}-${item.size}`} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
                          <img src={item.product.image} alt={item.product.name} className="w-12 h-16 object-cover bg-muted" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{item.product.name}</p>
                            <p className="text-xs text-muted-foreground">{item.size} × {item.quantity}</p>
                          </div>
                          <span className="font-mono text-sm">£{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </motion.div>

                    {/* Delivery estimate */}
                    <motion.div
                      className="bg-secondary/10 border border-secondary/20 p-4 flex items-center gap-3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <span className="text-secondary text-lg">📦</span>
                      <div>
                        <p className="text-sm font-medium">Estimated Delivery</p>
                        <p className="text-xs text-muted-foreground">
                          {shipping === 0 ? "Free standard delivery" : "Standard delivery (£4.95)"} — 2-4 working days
                        </p>
                      </div>
                    </motion.div>

                    <div className="flex gap-4">
                      <motion.button
                        onClick={() => setCurrentStep(1)}
                        className="flex items-center gap-2 px-6 py-4 border border-border label-mono text-xs hover:bg-muted transition-colors"
                        whileTap={{ scale: 0.97 }}
                      >
                        <ArrowLeft size={14} /> BACK
                      </motion.button>
                      <motion.button
                        onClick={handlePlaceOrder}
                        disabled={isProcessing}
                        className="flex-1 relative bg-primary text-primary-foreground py-4 label-mono text-xs hover:bg-accent transition-colors overflow-hidden disabled:opacity-70"
                        whileTap={{ scale: 0.98 }}
                      >
                        {isProcessing && (
                          <motion.div
                            className="absolute inset-0 bg-secondary"
                            initial={{ x: "-100%" }}
                            animate={{ x: "0%" }}
                            transition={{ duration: 2 }}
                          />
                        )}
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          <Lock size={12} />
                          {isProcessing ? "PROCESSING..." : "PLACE ORDER — £" + total.toFixed(2)}
                        </span>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:sticky lg:top-28 lg:self-start bg-muted/50 p-8 space-y-4">
              <h3 className="label-mono text-xs">ORDER SUMMARY</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex items-center gap-3 py-2">
                    <img src={item.product.image} alt={item.product.name} className="w-10 h-12 object-cover bg-muted" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{item.product.name}</p>
                      <p className="text-[10px] text-muted-foreground">{item.size} × {item.quantity}</p>
                    </div>
                    <span className="font-mono text-xs">£{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-4 space-y-2 text-sm">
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
                <div className="border-t border-border pt-2 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="font-mono text-lg">£{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Trust badges */}
              <div className="pt-4 border-t border-border space-y-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Lock size={12} /> SSL Encrypted Checkout
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>🔄</span> 30-Day Free Returns
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>🇬🇧</span> UK-Based Support
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default Checkout;
