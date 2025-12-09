import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Smartphone, Watch, Laptop, Headphones, ChevronRight, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Mobile phones data using local PNG images
const mobilePhones = [
  { name: "Google Pixel 9 Pro", image: "/Mobiles/Google-Pixel-9-Pro-3.png" },
  { name: "Smartphone 1", image: "/Mobiles/OIP-removebg-preview.png" },
  { name: "Smartphone 2", image: "/Mobiles/OIP__2_-removebg-preview.png" },
  { name: "Smartphone 3", image: "/Mobiles/OIP (6)-fotor-bg-remover-2025120923527.png" },
  { name: "Smartphone 4", image: "/Mobiles/WhatsApp_Image_2025-12-10_at_12.09.35_AM-removebg-preview.png" },
];

// Watches data using local PNG images
const watches = [
  { name: "Smartwatch 1", image: "/watches/smart-removebg-preview.png" },
  { name: "Smartwatch 2", image: "/watches/Gemini_Generated-removebg-preview.png" },
  { name: "Smartwatch 3", image: "/watches/Gemini_Generated_Image_lt52jlt52jlt52jl-removebg-preview.png" },
  { name: "Smartwatch 4", image: "/watches/Gemini_Generated_Image_pa4a18pa4a18pa4a-removebg-preview.png" },
  { name: "Smartwatch 5", image: "/watches/WhatsApp_Image_2025-12-10_at_12.20.20_AM-removebg-preview.png" },
];

// Tablets & Laptops data using PNG images
const tabletsAndLaptops = [
  { name: "Tablet 1", image: "/Tablets/OIP-removebg-preview (1).png" },
  { name: "Tablet 2", image: "/Tablets/WhatsApp_Image_2025-12-10_at_12.24.28_AM-removebg-preview.png" },
  { name: "Laptop 1", image: "/Laptops/OIP-removebg-preview.png" },
  { name: "Laptop 2", image: "/Laptops/OIP__1_-removebg-preview.png" },
  { name: "Laptop 3", image: "/Laptops/OIP__2_-removebg-preview (1).png" },
];

// Accessories data using local images
const accessories = [
  { name: "Accessory 1", image: "/Accessories/OIP.jfif" },
  { name: "Accessory 2", image: "/Accessories/OIP (1).jfif" },
  { name: "Accessory 3", image: "/Accessories/OIP(2).jfif" },
];

// Product categories with icons
const categories = [
  {
    id: "phones",
    title: "Premium Smartphones",
    subtitle: "Latest flagship devices",
    icon: Smartphone,
    items: mobilePhones,
    gradient: "from-blue-500/20 to-purple-500/20"
  },
  {
    id: "watches",
    title: "Luxury Smartwatches",
    subtitle: "Wearable technology",
    icon: Watch,
    items: watches,
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    id: "tablets",
    title: "Tablets & Laptops",
    subtitle: "Powerful computing",
    icon: Laptop,
    items: tabletsAndLaptops,
    gradient: "from-orange-500/20 to-red-500/20"
  },
  {
    id: "accessories",
    title: "Accessories",
    subtitle: "Complete your setup",
    icon: Headphones,
    items: accessories,
    gradient: "from-pink-500/20 to-rose-500/20"
  },
];

// Enhanced Product Card Component
const ProductCard = ({
  item,
  index
}: {
  item: { name: string; image: string };
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      className="product-card group cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
    >
      <div className="relative h-full rounded-2xl overflow-hidden bg-gradient-to-br from-card to-card/50 border border-border/30 hover:border-primary/50 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10">
        {/* Shimmer Effect on Hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />

        {/* Image Container - Fixed size for consistency */}
        <div className="relative w-full h-48 md:h-56 overflow-hidden p-4">
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent z-10" />
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
          />
        </div>

        {/* Glow Effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
};

// Category Section Component
const CategorySection = ({
  category,
  refProp
}: {
  category: typeof categories[0];
  refProp: React.RefObject<HTMLDivElement>;
}) => (
  <div ref={refProp} className="mb-20">
    {/* Category Header */}
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center border border-border/30`}>
          <category.icon className="w-7 h-7 text-primary" />
        </div>
        <div>
          <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground">
            {category.title}
          </h3>
          <p className="text-muted-foreground text-sm">{category.subtitle}</p>
        </div>
      </div>
      <motion.button
        whileHover={{ x: 5 }}
        className="hidden md:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
      >
        View All <ChevronRight className="w-4 h-4" />
      </motion.button>
    </div>

    {/* Products Grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
      {category.items.map((item, index) => (
        <ProductCard key={index} item={item} index={index} />
      ))}
    </div>
  </div>
);

export const BrandCarousel = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const phonesRef = useRef<HTMLDivElement>(null);
  const watchesRef = useRef<HTMLDivElement>(null);
  const tabletsRef = useRef<HTMLDivElement>(null);
  const accessoriesRef = useRef<HTMLDivElement>(null);

  const refs = [phonesRef, watchesRef, tabletsRef, accessoriesRef];

  useEffect(() => {
    const ctx = gsap.context(() => {
      refs.forEach((ref, i) => {
        if (ref.current) {
          gsap.fromTo(
            ref.current.querySelectorAll('.product-card'),
            { opacity: 0, y: 80, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 80%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
        <div className="absolute top-1/3 left-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4" />
            PRODUCT CATALOG
            <Sparkles className="w-4 h-4" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            <span className="text-foreground">Premium </span>
            <span className="text-gradient">Electronics</span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body">
            Explore our curated collection of cutting-edge technology products,
            sourced from world-renowned manufacturers
          </p>
        </motion.div>

        {/* Product Categories */}
        {categories.map((category, index) => (
          <CategorySection
            key={category.id}
            category={category}
            refProp={refs[index]}
          />
        ))}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="text-muted-foreground mb-4">
            Looking for specific products? Contact our team for custom orders.
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/30 transition-shadow"
          >
            Request Catalog
            <ChevronRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
