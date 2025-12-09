import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const brands = [
  {
    name: "APPLE",
    logo: "https://cdn.brandfetch.io/apple.com/w/400/h/400",
    phone: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop"
  },
  {
    name: "SAMSUNG",
    logo: "https://cdn.brandfetch.io/samsung.com/w/400/h/400",
    phone: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop"
  },
  {
    name: "XIAOMI",
    logo: "https://cdn.brandfetch.io/mi.com/w/400/h/400",
    phone: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=400&fit=crop"
  },
  {
    name: "HUAWEI",
    logo: "https://cdn.brandfetch.io/huawei.com/w/400/h/400",
    phone: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop"
  },
  {
    name: "SONY",
    logo: "https://cdn.brandfetch.io/sony.com/w/400/h/400",
    phone: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop"
  },
  {
    name: "LENOVO",
    logo: "https://cdn.brandfetch.io/lenovo.com/w/400/h/400",
    phone: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1617625802912-cde586faf331?w=400&h=400&fit=crop"
  },
  {
    name: "ASUS",
    logo: "https://cdn.brandfetch.io/asus.com/w/400/h/400",
    phone: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=400&fit=crop"
  },
  {
    name: "ACER",
    logo: "https://cdn.brandfetch.io/acer.com/w/400/h/400",
    phone: "https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=400&h=400&fit=crop"
  },
  {
    name: "ALCATEL",
    logo: "https://logo.clearbit.com/alcatel-mobile.com",
    phone: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=400&h=400&fit=crop"
  },
  {
    name: "AMAZON",
    logo: "https://cdn.brandfetch.io/amazon.com/w/400/h/400",
    phone: "https://images.unsplash.com/photo-1609779898731-d4ab5a61e887?w=400&h=600&fit=crop",
    watch: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=400&fit=crop"
  },
];

// Duplicate for seamless loop
const duplicatedBrands = [...brands, ...brands];

export const BrandCarousel = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const phonesRef = useRef<HTMLDivElement>(null);
  const watchesRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // GSAP Animation for carousel
    if (carouselRef.current) {
      gsap.fromTo(
        carouselRef.current.querySelectorAll('.brand-logo-card'),
        {
          opacity: 0,
          y: 50,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: carouselRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }

    // GSAP Animation for mobile phones
    if (phonesRef.current) {
      gsap.fromTo(
        phonesRef.current.querySelectorAll('.product-card'),
        {
          opacity: 0,
          y: 100,
          rotateX: -15
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: phonesRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }

    // GSAP Animation for watches
    if (watchesRef.current) {
      gsap.fromTo(
        watchesRef.current.querySelectorAll('.product-card'),
        {
          opacity: 0,
          scale: 0.5,
          rotation: -180
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: {
            trigger: watchesRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="py-16 border-y border-border/30 overflow-hidden bg-card/30">
      <div className="container mx-auto px-6 mb-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground text-sm tracking-widest uppercase"
        >
          Trusted by leading brands worldwide
        </motion.p>
      </div>

      {/* Brand Logos Carousel */}
      <div
        ref={carouselRef}
        className="relative mb-12"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Scrolling Container */}
        <motion.div
          className="flex gap-12 items-center py-8"
          animate={{ x: isPaused ? undefined : [0, -1920] }}
          transition={{
            x: {
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {duplicatedBrands.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="brand-logo-card flex-shrink-0 px-6 cursor-pointer"
              onClick={() => setSelectedBrand(brand.name)}
            >
              <div className="w-32 h-20 rounded-xl flex items-center justify-center bg-gradient-to-br from-card to-secondary/30 border border-border/40 hover:border-primary/40 transition-all shadow-lg hover:shadow-xl p-3">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="max-w-full max-h-full object-contain filter brightness-90 hover:brightness-110 transition-all"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML += `<span class="font-display font-bold text-lg text-foreground">${brand.name}</span>`;
                  }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Mobile Phones Showcase */}
      <div ref={phonesRef} className="container mx-auto px-6 mb-16">
        <h3 className="text-center text-2xl md:text-3xl font-display font-bold mb-8 text-foreground">
          Latest Mobile Devices
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className="product-card group cursor-pointer"
              onClick={() => setSelectedBrand(brand.name)}
            >
              <div className="relative bg-gradient-to-br from-card to-secondary/20 rounded-2xl p-4 border border-border/50 hover:border-primary/40 transition-all h-full flex flex-col items-center justify-center shadow-lg hover:shadow-2xl overflow-hidden">
                <div className="w-full h-48 mb-4 rounded-xl overflow-hidden bg-secondary/20 flex items-center justify-center">
                  <img
                    src={brand.phone}
                    alt={`${brand.name} mobile phone`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=600&fit=crop";
                    }}
                  />
                </div>

                <div className="w-12 h-12 mb-2 rounded-lg overflow-hidden bg-white/90 p-1 flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                <p className="font-display font-semibold text-sm text-center text-foreground group-hover:text-primary transition-colors">
                  {brand.name}
                </p>
                <p className="font-body text-xs text-muted-foreground text-center mt-1">
                  Mobile Series
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Smartwatches Showcase */}
      <div ref={watchesRef} className="container mx-auto px-6">
        <h3 className="text-center text-2xl md:text-3xl font-display font-bold mb-8 text-foreground">
          Premium Smartwatches
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className="product-card group cursor-pointer"
              onClick={() => setSelectedBrand(brand.name)}
            >
              <div className="relative bg-gradient-to-br from-primary/5 to-card rounded-2xl p-4 border border-border/50 hover:border-primary/40 transition-all h-full flex flex-col items-center justify-center shadow-lg hover:shadow-2xl overflow-hidden">
                <div className="w-full h-48 mb-4 rounded-full overflow-hidden bg-secondary/20 flex items-center justify-center p-4">
                  <img
                    src={brand.watch}
                    alt={`${brand.name} smartwatch`}
                    className="w-full h-full object-cover rounded-full group-hover:rotate-12 group-hover:scale-110 transition-all duration-500"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop";
                    }}
                  />
                </div>

                <div className="w-12 h-12 mb-2 rounded-lg overflow-hidden bg-white/90 p-1 flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                <p className="font-display font-semibold text-sm text-center text-foreground group-hover:text-primary transition-colors">
                  {brand.name}
                </p>
                <p className="font-body text-xs text-muted-foreground text-center mt-1">
                  Watch Series
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
