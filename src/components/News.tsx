import { motion } from "framer-motion";
import { Users, Globe, Bus } from "lucide-react";

const news = [
  {
    icon: Users,
    title: "Leadership Boost: Tata Motors Veteran Joins Cubenz",
    points: [
      "Mr. Sanjay Bhatia, former General Manager, Tata Motors",
      "Has handled government tenders for the EV Bus Division",
      "Engages as a Consulting Partner & Industry Mentor exclusively at Cubenz",
    ],
  },
  {
    icon: Globe,
    title: "Global Breakthrough: Smart Freight Centre India & E-Dutra Brazil",
    badge: "2000 Heavy-Duty EV Chargers",
    points: [
      "Cubenz invited to participate on key areas of deep technical competence and strategic capability",
      "Positioned at the planning stage for the E-Dutra project",
      "Focus on strong position for technical collaboration & charger supply",
    ],
  },
  {
    icon: Bus,
    title: "EV Bus Charging – High-Value Projects in Pipeline",
    points: [
      "Hyderabad based Renewable Energy Group (RI Group) mandate initiated",
      "200 EV buses allocated by Telangana Government",
      "Scaling to 1,000+ EV buses in next 24-30 months",
      "Cubenz in final stage of charger supply, maintenance, and service",
    ],
  },
];

export const News = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-4"
        >
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Latest News
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">What's Happening at Cubenz Right Now</h2>
          <p className="text-muted-foreground">November-December 2025</p>
        </motion.div>

        {/* News Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {news.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl p-6 border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
              {item.badge && (
                <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-4">
                  {item.badge}
                </span>
              )}
              <ul className="space-y-2">
                {item.points.map((point, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    {point}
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
