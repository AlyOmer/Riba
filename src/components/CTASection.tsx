import { useRef, useEffect } from "react";
import { ArrowRight, Mail, Instagram, MapPin, Clock, Phone, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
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

const contactMethods = [
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: "+34 614 311 194",
    description: "Instant messaging support",
    href: "https://wa.me/34614311194",
    color: "#25D366",
    gradient: "from-green-500/20 to-emerald-500/20"
  },
  {
    icon: WhatsAppIcon,
    label: "WhatsApp 2",
    value: "+34 617 042 526",
    description: "Alternative contact line",
    href: "https://wa.me/34617042526",
    color: "#25D366",
    gradient: "from-green-500/20 to-teal-500/20"
  },
  {
    icon: Mail,
    label: "Email",
    value: "talha@mundodeliris.es",
    description: "Business inquiries",
    href: "mailto:talha@mundodeliris.es",
    color: "#EA4335",
    gradient: "from-red-500/20 to-orange-500/20"
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@mundo_del_iris_",
    description: "Follow our updates",
    href: "https://instagram.com/mundo_del_iris_",
    color: "#E4405F",
    gradient: "from-pink-500/20 to-purple-500/20"
  },
];

const quickInfo = [
  { icon: Clock, label: "Hours", value: "Mon - Sat: 9AM - 8PM" },
  { icon: Phone, label: "Response", value: "Within 2 hours" },
];

export const CTASection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);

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

      // Quick Info Animation
      gsap.fromTo(
        ".quick-info-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".quick-info",
            start: "top 85%",
          }
        }
      );

      // Right Content (Cards) Stagger Animation
      gsap.fromTo(
        ".contact-card",
        { opacity: 0, x: 50, rotateY: -10 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 0.8,
          stagger: 0.15,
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
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - CTA Content */}
          <div ref={leftContentRef} className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider border border-primary/20 mb-6"
            >
              <Sparkles className="w-4 h-4" />
              LET'S CONNECT
            </motion.div>

            <TextReveal>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Ready to Scale
                <span className="text-gradient block">Your Business?</span>
              </h2>
            </TextReveal>

            <p className="text-muted-foreground text-lg mb-8 font-body leading-relaxed max-w-lg">
              Partner with Mundo Del Iris for premium B2B electronics distribution.
              Our multilingual team is available around the clock to support your growth.
            </p>

            {/* Quick Info */}
            <div className="quick-info grid grid-cols-3 gap-4 mb-10">
              {quickInfo.map((info, index) => (
                <div
                  key={index}
                  className="quick-info-item text-center p-4 rounded-xl bg-card/50 border border-border/30"
                >
                  <info.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">{info.label}</p>
                  <p className="text-sm font-medium text-foreground">{info.value}</p>
                </div>
              ))}
            </div>

            {/* Main CTA Button */}
            <motion.a
              href="https://wa.me/34614311194"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold text-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Send className="w-5 h-5" />
              Start a Conversation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>

          {/* Right - Contact Cards */}
          <div ref={rightContentRef} className="space-y-4">
            <p className="text-muted-foreground text-sm uppercase tracking-wider mb-6">
              Choose your preferred contact method
            </p>

            {contactMethods.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card block p-6 rounded-2xl bg-gradient-to-r from-card to-card/80 border border-border/50 hover:border-primary/50 transition-all duration-300 group cursor-pointer relative overflow-hidden"
                whileHover={{ x: 10, scale: 1.02 }}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${item.color}20` }}
                    >
                      <item.icon
                        className="w-7 h-7"
                        style={{ color: item.color }}
                      />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm font-body">{item.label}</p>
                      <p className="text-foreground font-semibold text-lg font-body group-hover:text-primary transition-colors">
                        {item.value}
                      </p>
                      <p className="text-muted-foreground text-xs mt-0.5">{item.description}</p>
                    </div>
                  </div>

                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </motion.a>
            ))}

            {/* Trust Indicators */}
            <div className="pt-8 border-t border-border/30 mt-8">
              <div className="flex items-center gap-6 justify-center">
                <div className="text-center">
                  <p className="text-3xl font-display font-bold text-primary">24/7</p>
                  <p className="text-xs text-muted-foreground">Support Available</p>
                </div>
                <div className="w-px h-12 bg-border/50" />
                <div className="text-center">
                  <p className="text-3xl font-display font-bold text-primary">2hr</p>
                  <p className="text-xs text-muted-foreground">Avg Response</p>
                </div>
                <div className="w-px h-12 bg-border/50" />
                <div className="text-center">
                  <p className="text-3xl font-display font-bold text-primary">99%</p>
                  <p className="text-xs text-muted-foreground">Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
