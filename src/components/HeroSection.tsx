import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBuilding from "@/assets/hero-building.jpg";
import { FloatingParticles } from "./FloatingParticles";
import { MagneticButton } from "./MagneticButton";
import { SplitText } from "./TextReveal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial Text Reveal Animation
      const tl = gsap.timeline();

      tl.fromTo(
        ".hero-text-reveal",
        { y: 100, opacity: 0, rotateX: -20 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out"
        }
      )
        .fromTo(
          ".hero-button",
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.7)" },
          "-=0.5"
        );

      // 3D Card Floating Animation
      gsap.to(cardRef.current, {
        y: -20,
        rotationY: 5,
        duration: 3,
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingParticles count={40} />
        <div className="hero-bg-element absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="hero-bg-element absolute bottom-1/4 -right-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />

        {/* Animated Grid Pattern */}
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"
          animate={{ backgroundPosition: ["0px 0px", "100px 100px"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <motion.div style={{ y, opacity }} className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-left" ref={textRef}>
            <div className="hero-text-reveal mb-6">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider border border-primary/20">
                MUNDO DEL IRIS
              </span>
            </div>

            <h1 className="hero-text-reveal font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-6">
              <span className="block text-foreground hover:text-primary transition-colors duration-300">TECH</span>
              <span className="block text-gradient">COMPANY</span>
            </h1>

            <p className="hero-text-reveal text-muted-foreground text-lg md:text-xl max-w-lg mb-8 font-body leading-relaxed">
              We are a Tech Company and B2B Electronics Distributor, providing innovative solutions for businesses worldwide.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="hero-button">
                <MagneticButton strength={0.2}>
                  <Button variant="hero" size="xl" className="group">
                    Visit E-Shop
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </MagneticButton>
              </div>
              <div className="hero-button">
                <MagneticButton strength={0.2}>
                  <Button variant="hero-outline" size="xl" className="group">
                    <Play className="w-5 h-5" />
                    Watch Demo
                  </Button>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right Content - Floating Card */}
          <div className="relative hidden lg:block perspective-1000">
            {/* Main Card */}
            <div
              ref={cardRef}
              className="relative rounded-3xl overflow-hidden shadow-2xl transform-style-3d cursor-pointer"
              onMouseMove={(e) => {
                const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - left) / width - 0.5;
                const y = (e.clientY - top) / height - 0.5;
                gsap.to(cardRef.current, {
                  rotationY: x * 20,
                  rotationX: -y * 20,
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
              <div className="aspect-[4/3] rounded-3xl relative overflow-hidden">
                <img
                  src={heroBuilding}
                  alt="Mundo Del Iris Global Headquarters - Modern tech building at night"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/20 backdrop-blur-sm flex items-center justify-center mb-4 border border-primary/30">
                    <span className="text-primary text-2xl font-display font-bold">M</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                    Global Distribution
                  </h3>
                  <p className="text-muted-foreground">
                    Serving businesses across 50+ countries
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Team Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute -bottom-8 -left-8 glass-card rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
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
                  <p className="text-foreground text-sm font-medium">Professional Team</p>
                  <p className="text-muted-foreground text-xs">Multilingual experts</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-3 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};
