import { motion } from "framer-motion";
import { Factory, Award, Leaf } from "lucide-react";
import manufacturingImg from "@/assets/manufacturing.jpg";

const features = [
  {
    icon: Factory,
    title: "In-House Production",
    description: "Complete manufacturing capabilities for AC and DC chargers at our facility",
  },
  {
    icon: Award,
    title: "Quality Standards",
    description: "ISO, CE, BIS certified with full compliance to Indian safety standards",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    description: "Eco-friendly processes with local sourcing and minimal carbon footprint",
  },
];

export const Manufacturing = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-badge mb-4">Made in India</span>
          <h2 className="section-title mb-4">Manufacturing Excellence</h2>
          <p className="section-subtitle">
            State-of-the-art production facility in Ahmedabad
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-elevated text-center"
            >
              <div className="aspect-video rounded-xl overflow-hidden mb-6">
                <img
                  src={manufacturingImg}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <feature.icon className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
