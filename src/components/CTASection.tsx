import { useRef, useEffect } from "react";
import { ArrowRight, Mail, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "./MagneticButton";
import { TextReveal } from "./TextReveal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// WhatsApp icon component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export const CTASection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);

  const contactInfo = [
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: "+34 614 311 194",
      href: "https://wa.me/34614311194",
      color: "#25D366"
    },
    {
      icon: Mail,
      label: "Email",
      value: "mundodeliris1@gmail.com",
      href: "mailto:mundodeliris1@gmail.com",
      color: "#EA4335"
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@mundo_del_iris_",
      href: "https://instagram.com/mundo_del_iris_",
      color: "#E4405F"
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left Content Animation
      gsap.fromTo(
        leftContentRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftContentRef.current,
            start: "top 80%",
          }
        }
      );

      // Right Content (Cards) Stagger Animation
      gsap.fromTo(
        ".contact-card",
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: rightContentRef.current,
            start: "top 80%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={containerRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - CTA Content */}
          <div ref={leftContentRef}>
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider border border-primary/20 mb-6">
              GET IN TOUCH
            </span>
            <TextReveal>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Ready to Start
                <span className="text-gradient"> Your Project?</span>
              </h2>
            </TextReveal>
            <p className="text-muted-foreground text-lg mb-8 font-body leading-relaxed">
              Partner with us for all your B2B electronics needs. Our team is ready
              to help you scale your business with premium technology solutions.
            </p>

            <div className="flex flex-wrap gap-4">
              <MagneticButton strength={0.2}>
                <Button
                  variant="hero"
                  size="xl"
                  className="group"
                  onClick={() => window.open("https://wa.me/34614311194", "_blank")}
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </MagneticButton>
              <MagneticButton strength={0.2}>
                <Button variant="hero-outline" size="xl">
                  View Catalog
                </Button>
              </MagneticButton>
            </div>
          </div>

          {/* Right - Contact Cards */}
          <div ref={rightContentRef} className="space-y-4">
            {contactInfo.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card block p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 group cursor-pointer"
                onMouseEnter={(e) => {
                  gsap.to(e.currentTarget, { x: 10, scale: 1.02, duration: 0.3, ease: "power2.out" });
                  gsap.to(e.currentTarget.querySelector('.icon-container'), { scale: 1.1, duration: 0.3 });
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, { x: 0, scale: 1, duration: 0.3, ease: "power2.out" });
                  gsap.to(e.currentTarget.querySelector('.icon-container'), { scale: 1, duration: 0.3 });
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="icon-container w-12 h-12 rounded-xl flex items-center justify-center transition-transform"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <item.icon
                      className="w-6 h-6"
                      style={{ color: item.color }}
                    />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm font-body">{item.label}</p>
                    <p className="text-foreground font-medium font-body group-hover:text-primary transition-colors">{item.value}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
