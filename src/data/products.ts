import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";
import product9 from "@/assets/product-9.jpg";
import product10 from "@/assets/product-10.jpg";
import product11 from "@/assets/product-11.jpg";
import product12 from "@/assets/product-12.jpg";
import product13 from "@/assets/product-13.jpg";
import product14 from "@/assets/product-14.jpg";
import product15 from "@/assets/product-15.jpg";
import product16 from "@/assets/product-16.jpg";
import product17 from "@/assets/product-17.jpg";
import product18 from "@/assets/product-18.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  tag: string | null;
  category: "face" | "body" | "hair" | "sets";
  skinType: string[];
  description: string;
  fullDescription: string;
  sizes: { label: string; price: number }[];
  ingredients: string[];
  howToUse: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "luminous-serum",
    name: "Luminous Serum",
    price: 68,
    rating: 4.9,
    reviews: 312,
    image: product1,
    tag: "BEST SELLER",
    category: "face",
    skinType: ["All Skin Types", "Dry"],
    description: "A lightweight, fast-absorbing serum for radiant, hydrated skin.",
    fullDescription: "Our hero product. Formulated with bakuchiol, hyaluronic acid, and vitamin C to brighten, hydrate, and protect. Clinical trials showed 97% of participants experienced visible improvement in skin radiance within 14 days. Fragrance-free, dermatologist-tested.",
    sizes: [
      { label: "15ml", price: 38 },
      { label: "30ml", price: 68 },
      { label: "50ml", price: 92 },
    ],
    ingredients: ["Bakuchiol", "Hyaluronic Acid", "Vitamin C", "Squalane", "Niacinamide"],
    howToUse: ["Cleanse face thoroughly", "Apply 3-4 drops to fingertips", "Gently press into skin, avoiding eye area", "Follow with moisturiser"],
    inStock: true,
  },
  {
    id: "barrier-cream",
    name: "Barrier Cream",
    price: 52,
    rating: 4.8,
    reviews: 234,
    image: product2,
    tag: "NEW",
    category: "face",
    skinType: ["Sensitive", "Dry"],
    description: "Rich ceramide cream that strengthens your skin's natural barrier.",
    fullDescription: "A deeply nourishing moisturiser formulated with ceramides, centella asiatica, and oat extract. Clinically proven to restore the skin barrier in 7 days. Perfect for sensitive, reactive, or compromised skin. No synthetic fragrances.",
    sizes: [
      { label: "30ml", price: 42 },
      { label: "50ml", price: 52 },
    ],
    ingredients: ["Ceramides NP/AP/EOP", "Centella Asiatica", "Oat Extract", "Shea Butter", "Panthenol"],
    howToUse: ["Apply after serum", "Use fingertips to gently press into skin", "Can be layered for extra hydration", "Use morning and evening"],
    inStock: true,
  },
  {
    id: "restoration-oil",
    name: "Restoration Oil",
    price: 74,
    rating: 4.7,
    reviews: 189,
    image: product3,
    tag: null,
    category: "face",
    skinType: ["Dry", "Mature"],
    description: "A luxurious blend of cold-pressed botanical oils for overnight repair.",
    fullDescription: "Nine cold-pressed botanical oils work overnight to repair, nourish, and restore. Rosehip, marula, and jojoba oils deliver essential fatty acids while bakuchiol stimulates collagen production. Wake up to plumper, more resilient skin.",
    sizes: [
      { label: "15ml", price: 44 },
      { label: "30ml", price: 74 },
    ],
    ingredients: ["Rosehip Oil", "Marula Oil", "Jojoba Oil", "Bakuchiol", "Vitamin E"],
    howToUse: ["Apply as the last step of your evening routine", "Warm 4-5 drops between palms", "Press gently into face and neck", "Allow to absorb before sleeping"],
    inStock: true,
  },
  {
    id: "terra-cleanser",
    name: "Terra Hive Cleanser",
    price: 38,
    rating: 4.9,
    reviews: 456,
    image: product4,
    tag: "CULT FAVE",
    category: "face",
    skinType: ["All Skin Types"],
    description: "Gentle clay cleanser that purifies without stripping.",
    fullDescription: "Our cult-favourite cleanser uses kaolin clay and willow bark to draw out impurities without disrupting the skin barrier. Transforms from cream to foam. Leaves skin clean, balanced, never tight. The one product everyone agrees on.",
    sizes: [
      { label: "100ml", price: 28 },
      { label: "200ml", price: 38 },
    ],
    ingredients: ["Kaolin Clay", "Willow Bark Extract", "Aloe Vera", "Glycerin", "Chamomile"],
    howToUse: ["Wet face with warm water", "Massage a small amount in circular motions", "Rinse thoroughly", "Pat dry with clean towel"],
    inStock: true,
  },
  {
    id: "hydra-mist",
    name: "Hydra Mist",
    price: 44,
    rating: 4.6,
    reviews: 167,
    image: product5,
    tag: null,
    category: "face",
    skinType: ["All Skin Types", "Dehydrated"],
    description: "Refreshing hyaluronic acid mist for instant hydration boost.",
    fullDescription: "A fine-mist toner with three weights of hyaluronic acid for multi-layer hydration. Rose water and aloe vera soothe and calm. Use throughout the day over makeup for a dewy refresh. Travel-friendly format.",
    sizes: [
      { label: "50ml", price: 28 },
      { label: "100ml", price: 44 },
    ],
    ingredients: ["Hyaluronic Acid (3 weights)", "Rose Water", "Aloe Vera", "Glycerin", "Cucumber Extract"],
    howToUse: ["Hold 15cm from face", "Mist 2-3 sprays over clean or made-up skin", "Allow to absorb naturally", "Reapply throughout the day as needed"],
    inStock: true,
  },
  {
    id: "eye-revive",
    name: "Eye Revive Complex",
    price: 58,
    rating: 4.8,
    reviews: 203,
    image: product6,
    tag: null,
    category: "face",
    skinType: ["All Skin Types", "Mature"],
    description: "Targeted eye treatment for dark circles, puffiness, and fine lines.",
    fullDescription: "A concentrated peptide complex specifically formulated for the delicate eye area. Caffeine reduces puffiness, vitamin K targets dark circles, and retinal smooths fine lines. Cooling ceramic applicator included.",
    sizes: [
      { label: "15ml", price: 58 },
    ],
    ingredients: ["Peptide Complex", "Caffeine", "Vitamin K", "Retinal", "Cucumber Extract"],
    howToUse: ["Apply a grain-of-rice amount to ring finger", "Gently tap around orbital bone", "Use morning and evening", "Avoid pulling or dragging the skin"],
    inStock: true,
  },
  {
    id: "clarity-toner",
    name: "Clarity Toner",
    price: 36,
    rating: 4.5,
    reviews: 145,
    image: product7,
    tag: null,
    category: "face",
    skinType: ["Oily", "Combination"],
    description: "Balancing toner with BHA and niacinamide for clear, refined skin.",
    fullDescription: "A gentle exfoliating toner with 2% salicylic acid and 5% niacinamide. Unclogs pores, reduces excess oil, and refines skin texture without irritation. pH-balanced at 5.5 for optimal skin health.",
    sizes: [
      { label: "100ml", price: 26 },
      { label: "200ml", price: 36 },
    ],
    ingredients: ["Salicylic Acid 2%", "Niacinamide 5%", "Green Tea Extract", "Witch Hazel", "Allantoin"],
    howToUse: ["Apply to cotton pad after cleansing", "Sweep across face avoiding eyes", "Allow to absorb before next step", "Use evening only, build up gradually"],
    inStock: true,
  },
  {
    id: "body-glow-oil",
    name: "Body Glow Oil",
    price: 48,
    rating: 4.7,
    reviews: 178,
    image: product8,
    tag: "BEST SELLER",
    category: "body",
    skinType: ["All Skin Types"],
    description: "Dry body oil with a subtle luminous finish.",
    fullDescription: "A fast-absorbing dry oil that leaves skin silky, nourished, and subtly luminous. Argan, sweet almond, and vitamin E oil blend with light-reflecting minerals. No greasy residue. The scent of warm amber and sandalwood lingers beautifully.",
    sizes: [
      { label: "100ml", price: 38 },
      { label: "200ml", price: 48 },
    ],
    ingredients: ["Argan Oil", "Sweet Almond Oil", "Vitamin E", "Light-Reflecting Minerals", "Sandalwood"],
    howToUse: ["Apply to damp skin after showering", "Massage in long upward strokes", "Allow to absorb before dressing", "Reapply to dry areas as needed"],
    inStock: true,
  },
  {
    id: "terra-lip-balm",
    name: "Terra Hive Lip Balm",
    price: 18,
    rating: 4.9,
    reviews: 523,
    image: product9,
    tag: "CULT FAVE",
    category: "body",
    skinType: ["All Skin Types"],
    description: "Nourishing lip treatment with shea butter and vitamin E.",
    fullDescription: "Our most-reviewed product. A deeply hydrating lip balm with shea butter, beeswax, and vitamin E. Repairs cracked lips overnight, provides all-day moisture, and sits beautifully under lipstick. Unscented.",
    sizes: [
      { label: "10g", price: 18 },
    ],
    ingredients: ["Shea Butter", "Beeswax", "Vitamin E", "Jojoba Oil", "Lanolin"],
    howToUse: ["Apply liberally to lips", "Reapply throughout the day", "Use as overnight lip mask", "Layer under lipstick for smooth application"],
    inStock: true,
  },
  {
    id: "refining-scrub",
    name: "Refining Scrub",
    price: 42,
    rating: 4.6,
    reviews: 134,
    image: product10,
    tag: "NEW",
    category: "face",
    skinType: ["Normal", "Combination"],
    description: "Gentle physical exfoliant with rice bran and volcanic ash.",
    fullDescription: "A refined exfoliating treatment using micro-fine rice bran particles and volcanic ash. Buffs away dead skin cells to reveal smoother, brighter skin. Enriched with honey and green tea for soothing antioxidant protection.",
    sizes: [
      { label: "75ml", price: 32 },
      { label: "150ml", price: 42 },
    ],
    ingredients: ["Rice Bran", "Volcanic Ash", "Honey", "Green Tea", "Jojoba Beads"],
    howToUse: ["Apply to damp skin 2-3 times per week", "Massage gently in circular motions", "Avoid eye area", "Rinse with warm water and follow with serum"],
    inStock: true,
  },
  {
    id: "mineral-shield",
    name: "Mineral Shield SPF 50",
    price: 34,
    rating: 4.8,
    reviews: 289,
    image: product11,
    tag: null,
    category: "face",
    skinType: ["All Skin Types"],
    description: "Lightweight mineral sunscreen with zero white cast.",
    fullDescription: "100% mineral UV protection with zinc oxide and titanium dioxide. Lightweight, invisible finish with no white cast on all skin tones. Enriched with antioxidants to fight free radical damage. Reef-safe, cruelty-free.",
    sizes: [
      { label: "30ml", price: 24 },
      { label: "50ml", price: 34 },
    ],
    ingredients: ["Zinc Oxide 15%", "Titanium Dioxide 5%", "Vitamin E", "Green Tea Extract", "Squalane"],
    howToUse: ["Apply as the last step of your morning routine", "Use two finger-lengths for full face", "Reapply every 2 hours in direct sun", "Allow to set for 5 minutes before makeup"],
    inStock: true,
  },
  {
    id: "silk-hair-oil",
    name: "Silk Hair Oil",
    price: 46,
    rating: 4.7,
    reviews: 198,
    image: product12,
    tag: null,
    category: "hair",
    skinType: ["All Hair Types"],
    description: "Weightless finishing oil for shine, smoothness, and frizz control.",
    fullDescription: "A featherweight blend of camellia, argan, and moringa oils that tames frizz, adds brilliant shine, and protects against heat damage up to 230°C. No silicones, no build-up. Works on wet or dry hair.",
    sizes: [
      { label: "30ml", price: 32 },
      { label: "50ml", price: 46 },
    ],
    ingredients: ["Camellia Oil", "Argan Oil", "Moringa Oil", "Vitamin E", "Meadowfoam Seed Oil"],
    howToUse: ["Warm 2-3 drops between palms", "Apply to mid-lengths and ends of damp hair", "Can be used on dry hair for finishing", "Avoid roots if hair is fine"],
    inStock: true,
  },
  // New products
  {
    id: "midnight-repair",
    name: "Midnight Repair Cream",
    price: 62,
    rating: 4.8,
    reviews: 156,
    image: product13,
    tag: "NEW",
    category: "face",
    skinType: ["Dry", "Mature", "All Skin Types"],
    description: "Intensive overnight cream with retinal and peptides for renewal.",
    fullDescription: "A rich, deeply restorative night cream that works while you sleep. Encapsulated retinal gradually releases through the night, stimulating cell turnover without irritation. Peptide complex firms and plumps. Wake up to visibly renewed, bouncy skin.",
    sizes: [
      { label: "30ml", price: 48 },
      { label: "50ml", price: 62 },
    ],
    ingredients: ["Encapsulated Retinal", "Peptide Complex", "Squalane", "Ceramides", "Shea Butter"],
    howToUse: ["Apply as the final step of your evening routine", "Use a pea-sized amount for full face", "Gently press into skin, avoid eye area", "Use nightly for best results"],
    inStock: true,
  },
  {
    id: "botanical-hand-cream",
    name: "Botanical Hand Cream",
    price: 24,
    rating: 4.7,
    reviews: 287,
    image: product14,
    tag: null,
    category: "body",
    skinType: ["All Skin Types"],
    description: "Fast-absorbing hand cream with shea butter and botanical extracts.",
    fullDescription: "A non-greasy, deeply moisturising hand cream infused with shea butter, calendula, and sweet almond oil. Absorbs in seconds, leaving hands soft and subtly scented with warm botanicals. Compact tube for handbag or desk.",
    sizes: [
      { label: "50ml", price: 16 },
      { label: "100ml", price: 24 },
    ],
    ingredients: ["Shea Butter", "Calendula Extract", "Sweet Almond Oil", "Vitamin E", "Beeswax"],
    howToUse: ["Apply a small amount to clean hands", "Massage into hands and cuticles", "Reapply throughout the day", "Use before bed for overnight treatment"],
    inStock: true,
  },
  {
    id: "whipped-body-butter",
    name: "Whipped Body Butter",
    price: 38,
    rating: 4.9,
    reviews: 342,
    image: product15,
    tag: "BEST SELLER",
    category: "body",
    skinType: ["Dry", "All Skin Types"],
    description: "Ultra-rich whipped body butter for deep, lasting hydration.",
    fullDescription: "Luxuriously whipped shea and cocoa butters melt into skin on contact, delivering hours of intense hydration. Enriched with vitamin E and coconut oil. The delicate scent of vanilla and jasmine creates a spa-like ritual. No mineral oils or parabens.",
    sizes: [
      { label: "150ml", price: 28 },
      { label: "250ml", price: 38 },
    ],
    ingredients: ["Shea Butter", "Cocoa Butter", "Coconut Oil", "Vitamin E", "Jasmine Extract"],
    howToUse: ["Scoop a generous amount", "Warm between palms", "Massage into body focusing on dry areas", "Best applied after bathing on damp skin"],
    inStock: true,
  },
  {
    id: "scalp-revival",
    name: "Scalp Revival Serum",
    price: 42,
    rating: 4.6,
    reviews: 112,
    image: product16,
    tag: null,
    category: "hair",
    skinType: ["All Hair Types"],
    description: "Targeted scalp treatment to soothe, balance, and promote growth.",
    fullDescription: "A precision-tip serum that delivers salicylic acid, tea tree, and biotin directly to the scalp. Unclogs follicles, reduces flakiness, and creates the optimal environment for healthy hair growth. Use 3x weekly for visible results in 6 weeks.",
    sizes: [
      { label: "30ml", price: 32 },
      { label: "50ml", price: 42 },
    ],
    ingredients: ["Salicylic Acid 1%", "Tea Tree Oil", "Biotin", "Peppermint Extract", "Zinc PCA"],
    howToUse: ["Part hair into sections", "Apply drops directly to scalp", "Massage in with fingertips for 2 minutes", "Leave in — do not rinse. Use 3x per week"],
    inStock: true,
  },
  {
    id: "complete-ritual-set",
    name: "The Complete Ritual Set",
    price: 148,
    rating: 4.9,
    reviews: 89,
    image: product17,
    tag: "BEST SELLER",
    category: "sets",
    skinType: ["All Skin Types"],
    description: "Our five-step essentials in one beautifully packaged set.",
    fullDescription: "Everything you need for a complete morning-to-evening ritual. Includes Terra Hive Cleanser (100ml), Hydra Mist (50ml), Luminous Serum (15ml), Barrier Cream (30ml), and Mineral Shield SPF 50 (30ml). Packaged in a reusable linen-lined gift box. Save £22 versus buying individually.",
    sizes: [
      { label: "Full Set", price: 148 },
    ],
    ingredients: ["Bakuchiol", "Hyaluronic Acid", "Ceramides", "Niacinamide", "Zinc Oxide"],
    howToUse: ["Morning: Cleanser → Mist → Serum → Barrier Cream → SPF", "Evening: Cleanser → Mist → Serum → Barrier Cream", "Adjust steps based on your skin's needs", "See individual products for detailed instructions"],
    inStock: true,
  },
  {
    id: "travel-essentials",
    name: "Travel Essentials Kit",
    price: 58,
    rating: 4.8,
    reviews: 203,
    image: product18,
    tag: "NEW",
    category: "sets",
    skinType: ["All Skin Types"],
    description: "Flight-friendly minis of our bestsellers in a linen travel pouch.",
    fullDescription: "Your routine, miniaturised. Five travel-size bestsellers (all under 100ml) in a hand-stitched organic linen pouch. Includes Terra Hive Cleanser (30ml), Hydra Mist (15ml), Luminous Serum (10ml), Barrier Cream (15ml), and Terra Hive Lip Balm (5g). Perfect for weekends away or trying before committing to full sizes.",
    sizes: [
      { label: "Travel Kit", price: 58 },
    ],
    ingredients: ["Bakuchiol", "Hyaluronic Acid", "Ceramides", "Kaolin Clay", "Shea Butter"],
    howToUse: ["Pack in carry-on luggage (all sizes are flight-compliant)", "Follow your usual routine with mini sizes", "Refill pouch when products run out", "Great as a gift"],
    inStock: true,
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getProductsByCategory = (category: string) =>
  category === "all" ? products : products.filter((p) => p.category === category);
