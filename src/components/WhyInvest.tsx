import { motion } from "framer-motion";
import { TrendingUp, BarChart3 } from "lucide-react";
import evCharging1 from "@/assets/ev-charging-1.jpg";
import evCharging2 from "@/assets/ev-charging-2.jpg";

const features = [
  {
    image: evCharging1,
    icon: TrendingUp,
    title: "Investment Opportunity",
    points: [
      "India's EV market set to grow 50x by 2030",
      "Made-for-India, upgradable EV chargers",
      "30x revenue growth projected",
      "₹5-6 CR current orders",
    ],
  },
  {
    image: evCharging2,
    icon: BarChart3,
    title: "Market Landscape",
    points: [
      "Market to reach $30B by 2030",
      "Government mandates 30% EV adoption",
      "Requiring 400,000+ charging stations",
      "PLI schemes promoting local production",
    ],
  },
];

export const WhyInvest = () => {
  return (
    <section id="opportunity" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Market Opportunity
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">Why Invest in Cubenz?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Capturing India's Massive EV Charging Infrastructure Opportunity
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
            >
              <div className="aspect-video overflow-hidden rounded-xl mb-6">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center gap-3 mb-4">
                <feature.icon className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{feature.title}</h3>
              </div>
              <ul className="space-y-3">
                {feature.points.map((point, i) => (
                  <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span dangerouslySetInnerHTML={{ 
                      __html: point.replace(/(\d+x|\d+%|₹[\d-]+\s*CR|\$\d+B|\d+,\d+\+)/g, '<strong class="text-foreground">$1</strong>') 
                    }} />
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 bg-primary rounded-2xl p-6 flex items-center justify-center gap-3"
        >
          <span>💡</span>
          <p className="text-sm md:text-base font-medium text-primary-foreground text-center">
            Cubenz is building what the market will need 3-5 years from now, not just what it needs today
          </p>
        </motion.div>
      </div>
    </section>
  );
};
