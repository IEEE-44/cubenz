import { motion } from "framer-motion";

const metrics = [
  { value: "₹5-6 CR", label: "Current Orders", highlight: true },
  { value: "50+", label: "Operational Sites" },
  { value: "2024", label: "Year Established" },
  { value: "50+", label: "Service Engineers" },
];

const keyClients = [
  { name: "ORCAEVE", description: "Pan-India Network Operator", color: "text-blue-500" },
  { name: "HMEL", description: "HPCL Mittal Energy Limited", color: "text-orange-500" },
  { name: "DJT HAIKA", description: "Visakhapatnam CPO", color: "text-sky-600" },
  { name: "VINCHARGE", description: "Telangana CPO", color: "text-purple-600" },
];

const goToMarketStrategy = [
  { number: "01", text: "Increase Ahmedabad manufacturing capacity" },
  { number: "02", text: "Build partnerships with fleets, EV buses & energy players" },
  { number: "03", text: "Expand to 2400-3000 sites in tier-1/2 cities & highways" },
];

const milestones = [
  { date: "Oct 2024", text: "Manufacturing facility operational" },
  { date: "Dec 2024", text: "First commercial charger deployed" },
  { date: "By 2030", text: "Strategic expansion targeting 2400-3000 locations (very conservative)" },
  { date: "Planned", text: "Aggressive geographic expansion" },
];

export const Traction = () => {
  return (
    <section className="py-24 bg-background">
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
            Market Success
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">Traction & Validation</h2>
          <p className="text-muted-foreground text-lg">
            Proven track record with leading clients
          </p>
        </motion.div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`bg-card rounded-xl text-center py-8 shadow-sm border hover:shadow-md transition-all duration-300 ${
                metric.highlight ? "border-primary border-2" : "border-border"
              }`}
            >
              <div className={`text-3xl md:text-4xl font-bold ${metric.highlight ? "text-primary" : "text-primary"}`}>
                {metric.value}
              </div>
              <div className="text-sm text-muted-foreground mt-2">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Key Clients */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-xl font-bold text-foreground text-center mb-8">Key Clients</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {keyClients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-xl text-center py-6 border border-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-12 flex items-center justify-center mb-3">
                  <span className={`text-lg font-bold ${client.color}`}>{client.name}</span>
                </div>
                <p className="text-sm text-muted-foreground px-4">{client.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Go-to-Market Strategy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-xl font-bold text-foreground text-center mb-8">Our Go-to-Market Strategy</h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {goToMarketStrategy.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-xl text-center py-6 border border-border shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-sm">
                  {item.number}
                </div>
                <p className="text-sm text-muted-foreground px-4">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-xl font-bold text-foreground text-center mb-8">Growth Milestones</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-primary to-cyan-light rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300"
              >
                <div className="text-primary-foreground font-bold text-xl mb-2">{milestone.date}</div>
                <p className="text-sm text-primary-foreground/80">{milestone.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-primary rounded-2xl p-6 text-center"
        >
          <p className="text-primary-foreground font-semibold flex items-center justify-center gap-2">
            <span>📈</span>
            Cubenz has a clearer path to high margin recurring revenue
          </p>
        </motion.div>
      </div>
    </section>
  );
};
