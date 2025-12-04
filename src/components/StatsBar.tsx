import { motion } from "framer-motion";
import { BarChart3, Building2, CheckCircle, TrendingUp } from "lucide-react";

const stats = [
  { icon: BarChart3, value: "$30B", label: "Market by 2030" },
  { icon: Building2, value: "400,000+", label: "Charging Stations Needed" },
  { icon: CheckCircle, value: "50+", label: "Operational Sites" },
  { icon: TrendingUp, value: "50x", label: "Market Growth by 2030" },
];

export const StatsBar = () => {
  return (
    <section className="relative z-20 -mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl flex flex-col items-center text-center py-8 px-4 shadow-lg border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <stat.icon className="w-6 h-6 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
