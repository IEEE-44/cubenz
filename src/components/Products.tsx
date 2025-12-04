import { motion } from "framer-motion";
import { Zap, Gauge, CheckCircle } from "lucide-react";
import dcChargers from "@/assets/dc-chargers.jpg";

const acSpecs = ["3.3 kW", "7.4 kW", "11 kW", "15 kW", "22 kW"];
const dcSpecs = ["30 kW", "60 kW", "120 kW", "180 kW", "240 kW", "360 kW", "480 kW"];

const products = [
  {
    icon: Zap,
    title: "AC Chargers",
    subtitle: "Residential & Commercial",
    specs: acSpecs,
    features: [
      "Ideal for homes, societies, offices",
      "Type-2 connector compatibility",
      "Compact & energy efficient",
      "Single & dual-gun options",
    ],
  },
  {
    icon: Gauge,
    title: "DC Fast Chargers",
    subtitle: "High-Speed Charging",
    specs: dcSpecs,
    features: [
      "Highway corridors & fleet operators",
      "CCS2 protocol support",
      "Ultra-fast, minimal downtime",
      "Built for outdoor durability",
    ],
  },
];

export const Products = () => {
  return (
    <section id="products" className="py-24 bg-background">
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
            Our Products
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">Made-for-India EV Charging Solutions</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive range from residential to highway fast charging
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-sky rounded-3xl p-6 md:p-8 border border-border hover:shadow-lg transition-all duration-300 group"
            >
              <product.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-foreground mb-1">{product.title}</h3>
              <p className="text-sm text-muted-foreground mb-6">{product.subtitle}</p>

              <div className="aspect-video rounded-2xl overflow-hidden mb-6 bg-card shadow-sm">
                <img
                  src={dcChargers}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Specs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {product.specs.map((spec, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-full hover:scale-105 transition-transform"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              {/* Features */}
              <ul className="space-y-2">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Hero Product */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-navy rounded-3xl p-6 md:p-10 grid lg:grid-cols-2 gap-8 items-center"
        >
          <div>
            <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
              Hero Product
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              60kW/120kW DC Fast Charger
            </h3>
            <p className="text-white/70 mb-6">
              The market leader driving 70%+ of our sales
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "95% Efficiency", desc: "60kW/120kW output" },
                { label: "IP54 Protection", desc: "All-weather operation" },
                { label: "Dual Gun", desc: "Simultaneous charging" },
                { label: "Upgradable", desc: "to 180kW/240kW" },
              ].map((item, i) => (
                <div key={i} className="bg-white/10 rounded-xl p-4 hover:bg-white/15 transition-colors">
                  <div className="text-white font-semibold text-sm">{item.label}</div>
                  <div className="text-white/60 text-xs">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
            <img
              src={dcChargers}
              alt="DC Fast Charger"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
