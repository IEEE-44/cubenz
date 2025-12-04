import { motion } from "framer-motion";
import { Check } from "lucide-react";
import evCleanRevolution from "@/assets/ev-clean-revolution.jpg";

const policies = [
  {
    number: "01",
    title: "FAME II Scheme",
    subtitle: "₹10,000 Crore Allocation",
    points: [
      "Capital subsidy for charging equipment",
      "Demand incentives for EV purchases",
      "Infrastructure development support",
    ],
  },
  {
    number: "02",
    title: "Ministry of Power",
    subtitle: "Charging Guidelines",
    points: [
      "Mandatory charging space in buildings",
      "Single-window clearance",
      "Reduced electricity tariffs",
    ],
  },
  {
    number: "03",
    title: "PLI Scheme",
    subtitle: "Manufacturing Benefits",
    points: [
      "Production-linked incentives",
      "Reduced GST rates",
      "Income tax exemptions",
    ],
  },
];

export const GovernmentSupport = () => {
  return (
    <section className="py-20 bg-[hsl(200,30%,96%)]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            GOVERNMENT SUPPORT
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Government of India EV Policies & Schemes
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Strong policy support driving EV infrastructure development
          </p>
        </motion.div>

        {/* EV Clean Revolution Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden mb-16 max-w-2xl mx-auto"
        >
          <img
            src={evCleanRevolution}
            alt="EV for Clean Revolution"
            className="w-full h-48 md:h-56 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-cyan-500/60 flex items-center justify-center">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-wider">
              EV FOR CLEAN REVOLUTION!
            </h3>
          </div>
        </motion.div>

        {/* Policy Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {policies.map((policy, index) => (
            <motion.div
              key={policy.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-border/50"
            >
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg mb-6">
                {policy.number}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {policy.title}
              </h3>
              <p className="text-primary font-semibold mb-4">{policy.subtitle}</p>
              <ul className="space-y-3">
                {policy.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
