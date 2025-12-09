import { motion } from "framer-motion";
import { Linkedin, Twitter, Mail } from "lucide-react";
import { TextReveal } from "./TextReveal";

const team = [
  {
    name: "Marco Dezi",
    role: "CEO & Founder",
    initials: "MD",
  },
  {
    name: "Alessandro Dezi",
    role: "CTO",
    initials: "AD",
  },
  {
    name: "José Piñera",
    role: "Operations Director",
    initials: "JP",
  },
  {
    name: "Claudia Martinez",
    role: "Sales Manager",
    initials: "CM",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export const TeamSection = () => {
  return (
    <section id="team" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider border border-primary/20 mb-6">
            OUR TEAM
          </span>
          <TextReveal>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Meet the <span className="text-gradient">Experts</span>
            </h2>
          </TextReveal>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body">
            A professional and multilingual team dedicated to delivering excellence in every interaction.
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              variants={itemVariants}
              whileHover={{ y: -10, rotateY: 5 }}
              className="group"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10">
                {/* Avatar */}
                <div className="aspect-square bg-gradient-to-br from-secondary to-card flex items-center justify-center relative overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.4, type: "spring" }}
                    className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center relative"
                  >
                    <span className="font-display text-4xl font-bold text-primary">
                      {member.initials}
                    </span>
                    {/* Animated ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-primary/30"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    />
                  </motion.div>
                  
                  {/* Hover Overlay with Social Links */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    {[Linkedin, Twitter, Mail].map((Icon, i) => (
                      <motion.a
                        key={i}
                        href="#"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center transition-colors"
                      >
                        <Icon className="w-5 h-5 text-foreground" />
                      </motion.a>
                    ))}
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-6 text-center relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"
                    initial={{ y: "100%" }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <h3 className="relative font-display text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="relative text-primary text-sm font-medium">{member.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
