import { useRef, useEffect, useState } from "react";
import { TrendingUp, Users, Globe, Award } from "lucide-react";
import { TextReveal } from "./TextReveal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Globe, value: 50, suffix: "+", label: "Countries Served" },
  { icon: Users, value: 500, suffix: "+", label: "B2B Partners" },
  { icon: TrendingUp, value: 15, suffix: "M+", label: "Products Distributed" },
  { icon: Award, value: 10, suffix: "+", label: "Years Experience" },
];

const CountUp = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.to({ val: 0 }, {
      val: end,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      onUpdate: function () {
        setCount(Math.floor(this.targets()[0].val));
      }
    });
  }, [end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

export const AboutSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left Content Animation
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Stats Grid Stagger Animation
      gsap.fromTo(
        ".stat-card",
        { opacity: 0, y: 50, rotateX: -15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: rightRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Feature List Stagger
      gsap.fromTo(
        ".feature-item",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".feature-list",
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div ref={leftRef}>
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider border border-primary/20 mb-6">
              ABOUT US
            </span>
            <TextReveal>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                Leading the Future of
                <span className="text-gradient"> Tech Distribution</span>
              </h2>
            </TextReveal>
            <p className="text-muted-foreground text-lg mb-6 font-body leading-relaxed">
              Founded with a vision to revolutionize B2B electronics distribution,
              Mundo Del Iris has grown into a global powerhouse serving businesses across
              continents. Our commitment to quality, innovation, and customer
              satisfaction sets us apart in the industry.
            </p>
            <p className="text-muted-foreground mb-8 font-body leading-relaxed">
              With a professional and multilingual team, we ensure seamless
              communication and support for our diverse clientele. From startups
              to enterprises, we provide tailored solutions that drive success.
            </p>

            {/* Features List */}
            <div className="feature-list space-y-4">
              {["Premium Quality Products", "Fast Global Shipping", "Dedicated Account Managers"].map((item, i) => (
                <div
                  key={item}
                  className="feature-item flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Stats */}
          <div ref={rightRef}>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="stat-card p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 group cursor-pointer"
                  style={{ transformStyle: "preserve-3d" }}
                  onMouseEnter={(e) => {
                    gsap.to(e.currentTarget, { scale: 1.08, rotateY: 5, boxShadow: "0 20px 40px -20px rgba(var(--primary), 0.3)", duration: 0.3 });
                    gsap.to(e.currentTarget.querySelector('.stat-icon'), { scale: 1.1, duration: 0.3 });
                  }}
                  onMouseLeave={(e) => {
                    gsap.to(e.currentTarget, { scale: 1, rotateY: 0, boxShadow: "none", duration: 0.3 });
                    gsap.to(e.currentTarget.querySelector('.stat-icon'), { scale: 1, duration: 0.3 });
                  }}
                >
                  <div className="stat-icon w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-muted-foreground text-sm font-body">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
