import { useRef, useEffect } from "react";
import { Cpu, Globe, Shield, Zap, Server, HeadphonesIcon } from "lucide-react";
import { TextReveal } from "./TextReveal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Globe,
    title: "Global Distribution",
    description: "Seamless electronics distribution across 50+ countries with fast, reliable shipping and logistics.",
  },
  {
    icon: Cpu,
    title: "Tech Solutions",
    description: "Cutting-edge technology solutions tailored to meet your business needs and drive innovation.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Rigorous testing and certification processes ensure only the highest quality products.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Express shipping options and efficient supply chain management for rapid fulfillment.",
  },
  {
    icon: Server,
    title: "B2B Integration",
    description: "Seamless API integrations and enterprise solutions for streamlined operations.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Dedicated multilingual support team available around the clock to assist you.",
  },
];

export const ServicesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Services Grid Stagger Animation
      gsap.fromTo(
        ".service-card",
        { opacity: 0, y: 100, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="py-24 md:py-32 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider border border-primary/20 mb-6">
            OUR SERVICES
          </span>
          <TextReveal>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              What We <span className="text-gradient">Offer</span>
            </h2>
          </TextReveal>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body">
            Comprehensive technology solutions designed to accelerate your business growth and digital transformation.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card group relative cursor-pointer"
              onMouseEnter={(e) => {
                gsap.to(e.currentTarget, { y: -10, scale: 1.02, duration: 0.3, ease: "power2.out" });
                gsap.to(e.currentTarget.querySelector('.service-icon-bg'), { rotate: 10, scale: 1.1, duration: 0.3 });
              }}
              onMouseLeave={(e) => {
                gsap.to(e.currentTarget, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
                gsap.to(e.currentTarget.querySelector('.service-icon-bg'), { rotate: 0, scale: 1, duration: 0.3 });
              }}
            >
              <div className="h-full p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-colors duration-500 hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden">
                {/* Animated Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon with pulse effect */}
                <div className="service-icon-bg relative w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="relative font-display text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="relative text-muted-foreground font-body leading-relaxed">
                  {service.description}
                </p>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-bl-full transform scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 origin-top-right" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
