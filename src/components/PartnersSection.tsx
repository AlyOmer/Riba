import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Award, Handshake } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Partner/Brand logos from the Logos folder - Official brand PNGs
const partnerLogos = [
    { name: "Apple", image: "/Logos/apple.png" },
    { name: "Samsung", image: "/Logos/samsung.png" },
    { name: "Google", image: "/Logos/google.png" },
    { name: "Sony", image: "/Logos/sony.png" },
    { name: "Asus", image: "/Logos/asus.png" },
    { name: "Lenovo", image: "/Logos/lenovo.png" },
    { name: "Oppo", image: "/Logos/oppo.png" },
    { name: "Motorola", image: "/Logos/motorola.png" },
];

// Split into two rows for the marquee
const row1 = partnerLogos.slice(0, 4);
const row2 = partnerLogos.slice(4);

export const PartnersSection = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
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
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );

            // Stats animation
            gsap.fromTo(
                ".partner-stat",
                { opacity: 0, y: 30, scale: 0.9 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: "back.out(1.2)",
                    scrollTrigger: {
                        trigger: ".partner-stats",
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="partners"
            ref={sectionRef}
            className="py-24 relative overflow-hidden"
        >
            {/* Animated Background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                {/* Glowing orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: "1s" }} />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div ref={headerRef} className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider border border-primary/20 mb-6"
                    >
                        <Sparkles className="w-4 h-4" />
                        TRUSTED WORLDWIDE
                        <Sparkles className="w-4 h-4" />
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                        <span className="text-foreground">Premium </span>
                        <span className="text-gradient">Brand Partners</span>
                    </h2>

                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body leading-relaxed">
                        We proudly collaborate with the world's leading technology brands,
                        bringing you authentic products backed by official partnerships
                    </p>
                </div>

                {/* Partner Stats */}
                <div className="partner-stats grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                    {[
                        { icon: Award, value: "8+", label: "Official Partners" },
                        { icon: Handshake, value: "100%", label: "Authentic Products" },
                        { icon: Sparkles, value: "Premium", label: "Quality Assured" },
                        { icon: Award, value: "Global", label: "Distribution" },
                    ].map((stat, index) => (
                        <div
                            key={index}
                            className="partner-stat group relative"
                        >
                            <div className="text-center p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/30 hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
                                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <stat.icon className="w-6 h-6 text-primary" />
                                </div>
                                <div className="text-2xl md:text-3xl font-display font-bold text-foreground mb-1">
                                    {stat.value}
                                </div>
                                <p className="text-muted-foreground text-sm font-body">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Infinite Scrolling Logo Marquees */}
                <div className="space-y-8">
                    {/* Row 1 - Left to Right */}
                    <div className="relative overflow-hidden">
                        {/* Gradient Masks */}
                        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
                        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

                        <div className="flex animate-marquee hover:pause">
                            {[...row1, ...row1, ...row1, ...row1].map((partner, index) => (
                                <div key={index} className="flex-shrink-0 mx-6">
                                    <div className="w-28 h-28 md:w-36 md:h-36 p-4 flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                                        <img
                                            src={partner.image}
                                            alt={partner.name}
                                            className="w-full h-full object-contain group-hover:scale-105 transition-all duration-500"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Row 2 - Right to Left */}
                    <div className="relative overflow-hidden">
                        {/* Gradient Masks */}
                        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
                        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

                        <div className="flex animate-marquee-reverse hover:pause">
                            {[...row2, ...row2, ...row2, ...row2].map((partner, index) => (
                                <div key={index} className="flex-shrink-0 mx-6">
                                    <div className="w-28 h-28 md:w-36 md:h-36 p-4 flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                                        <img
                                            src={partner.image}
                                            alt={partner.name}
                                            className="w-full h-full object-contain group-hover:scale-105 transition-all duration-500"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Trust Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-16 text-center"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/60 border-2 border-background flex items-center justify-center">
                                    <span className="text-xs font-bold text-primary-foreground">✓</span>
                                </div>
                            ))}
                        </div>
                        <span className="text-foreground font-medium text-sm">
                            Verified & Authorized Distributor
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
