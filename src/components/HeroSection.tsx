import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import heroBuilding from "@/assets/hero-building.jpg";
import { FloatingParticles } from "./FloatingParticles";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Globe, Shield, Zap, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Feature badges
const features = [
  { icon: Globe, label: "50+ Countries" },
  { icon: Shield, label: "100% Authentic" },
  { icon: Zap, label: "Fast Delivery" },
];

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial Text Reveal Animation
      const tl = gsap.timeline();

      tl.fromTo(
        ".hero-badge",
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
      )
        .fromTo(
          ".hero-title-line",
          { y: 100, opacity: 0, rotateX: -30 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power4.out"
          },
          "-=0.3"
        )
        .fromTo(
          ".hero-description",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 30, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.7)" },
          "-=0.4"
        )
        .fromTo(
          ".hero-feature",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" },
          "-=0.3"
        );

      // 3D Card Floating Animation
      gsap.to(cardRef.current, {
        y: -15,
        rotationY: 3,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Parallax Background
      gsap.to(".hero-bg-element", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        },
        y: 150,
        rotation: 45
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingParticles count={50} />
        <div className="hero-bg-element absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="hero-bg-element absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-primary/15 rounded-full blur-[100px]" />
        <div className="hero-bg-element absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />

        {/* Animated Grid Pattern */}
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]"
          animate={{ backgroundPosition: ["0px 0px", "80px 80px"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
      </div>

      <motion.div
        style={{ y, opacity, scale }}
        className="container mx-auto px-6 relative z-10"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-left" ref={textRef}>
            {/* Badge */}
            <div className="hero-badge mb-8">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 text-primary text-sm font-semibold tracking-wider border border-primary/30 shadow-lg shadow-primary/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                MUNDO DEL IRIS
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] mb-8">
              <div className="hero-title-line overflow-hidden">
                <span className="block text-foreground">Your Global</span>
              </div>
              <div className="hero-title-line overflow-hidden">
                <span className="block text-gradient text-glow">Tech Partner</span>
              </div>
            </h1>

            {/* Description */}
            <p className="hero-description text-muted-foreground text-lg md:text-xl max-w-xl mb-10 font-body leading-relaxed">
              Premium B2B electronics distribution backed by 10+ years of expertise.
              We deliver innovation to businesses across <span className="text-primary font-medium">50+ countries</span> worldwide.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <motion.a
                href="#contact"
                className="hero-cta inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#about"
                className="hero-cta inline-flex items-center gap-2 px-8 py-4 rounded-full bg-card border border-border hover:border-primary/50 text-foreground font-semibold text-lg hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.a>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="hero-feature flex items-center gap-2 px-4 py-2 rounded-xl bg-card/50 backdrop-blur-sm border border-border/30"
                >
                  <feature.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground font-medium">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Floating Card */}
          <div className="relative hidden lg:block perspective-1000">
            {/* Main Card */}
            <motion.div
              ref={cardRef}
              className="relative rounded-3xl overflow-hidden shadow-2xl transform-style-3d cursor-pointer"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              onMouseMove={(e) => {
                const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - left) / width - 0.5;
                const y = (e.clientY - top) / height - 0.5;
                gsap.to(cardRef.current, {
                  rotationY: x * 15,
                  rotationX: -y * 15,
                  duration: 0.5,
                  ease: "power2.out"
                });
              }}
              onMouseLeave={() => {
                gsap.to(cardRef.current, {
                  rotationY: 0,
                  rotationX: 0,
                  duration: 1,
                  ease: "elastic.out(1, 0.5)"
                });
              }}
            >
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 via-primary/20 to-primary/50 rounded-3xl blur-xl opacity-50" />

              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-border/50">
                <img
                  src={heroBuilding}
                  alt="Mundo Del Iris Global Headquarters - Modern tech building at night"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                {/* Card Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/30">
                      <Globe className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">
                        Global Distribution
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        50+ countries served
                      </p>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Market Reach</span>
                        <span className="text-primary font-medium">98%</span>
                      </div>
                      <div className="h-1.5 bg-border rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "98%" }}
                          transition={{ duration: 1.5, delay: 1 }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Client Satisfaction</span>
                        <span className="text-primary font-medium">99%</span>
                      </div>
                      <div className="h-1.5 bg-border rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "99%" }}
                          transition={{ duration: 1.5, delay: 1.2 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Team Card */}
            <motion.div
              initial={{ opacity: 0, y: 50, x: -50 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-5 shadow-xl"
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 border-2 border-background flex items-center justify-center"
                    >
                      <span className="text-xs font-bold text-primary-foreground">
                        {String.fromCharCode(64 + i)}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-foreground font-semibold">500+ Partners</p>
                  <p className="text-muted-foreground text-xs">Trusted worldwide</p>
                </div>
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: -50, x: 50 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="absolute -top-4 -right-4 glass-card rounded-2xl p-4 shadow-xl"
            >
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-primary">15M+</p>
                <p className="text-muted-foreground text-xs">Products Distributed</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#partners"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  );
};
