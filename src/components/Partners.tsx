import { motion } from "framer-motion";

const partners = [
  {
    name: "Smart Freight Centre",
    description: "Global Collaboration",
    badge: "1000 Heavy-Duty Chargers",
    logo: "🌐 Smart Freight Centre",
    logoColor: "text-primary"
  },
  {
    name: "WRI India",
    description: "Sustainability Partner",
    badge: "Research Collaboration",
    logo: "WORLD RESOURCES INSTITUTE",
    logoColor: "text-amber-600"
  },
  {
    name: "TERI",
    description: "Energy Research",
    badge: "R&D Partner",
    logo: "TERI",
    logoColor: "text-orange-500"
  },
  {
    name: "iACE Technology",
    description: "Innovation Partner",
    badge: "Tech Collaboration",
    logo: "iACE",
    logoColor: "text-blue-600"
  },
  {
    name: "CII & SIAM",
    description: "Industry Associations",
    badge: "Member",
    logo: "CII SIAM",
    logoColor: "text-green-600"
  },
  {
    name: "GERMI",
    description: "Gujarat Energy Research Institute",
    badge: "Energy Research",
    logo: "GERMI",
    logoColor: "text-teal-600"
  },
  {
    name: "ICCT",
    description: "International Council on Clean Transportation",
    badge: "Environmental Standards",
    logo: "ICCT",
    logoColor: "text-slate-700"
  },
  {
    name: "E-Dutra Brazil",
    description: "International Expansion",
    badge: "1000+ Chargers",
    logo: "BR",
    logoColor: "text-green-500"
  }
];

export const Partners = () => {
  return (
    <section id="partners" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Strategic Collaborations
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Global Partnerships
          </h2>
          <p className="text-muted-foreground text-lg">
            Building the future with industry leaders
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group"
            >
              <div className="h-16 flex items-center justify-center mb-4">
                <div className={`text-sm font-bold ${partner.logoColor} leading-tight text-center`}>
                  {partner.logo}
                </div>
              </div>
              <h3 className="text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                {partner.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {partner.description}
              </p>
              <span className="inline-block px-4 py-1.5 bg-transparent border-2 border-primary text-primary text-xs font-semibold rounded-full">
                {partner.badge}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
