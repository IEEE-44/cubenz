import { motion } from "framer-motion";

const useOfFunds = [
  { label: "Manufacturing Scale", percentage: 40 },
  { label: "Market Expansion", percentage: 25 },
  { label: "R&D Technology", percentage: 20 },
  { label: "Working Capital", percentage: 15 },
];

export const Investment = () => {
  return (
    <section id="investment" className="py-24 bg-navy text-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 text-primary mb-4">
            Investment Opportunity
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Join India's EV Revolution
          </h2>
          <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary mb-2">
            ₹45 Crores
          </div>
          <p className="text-white/60">Investment Ask</p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Use of Funds */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/5 rounded-2xl p-6 md:p-8"
          >
            <h3 className="text-xl font-bold mb-6">Use of Funds</h3>
            <div className="space-y-4">
              {useOfFunds.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="h-10 bg-white/10 rounded-lg flex items-center px-4">
                      <span className="text-sm text-white/80">{item.label}</span>
                    </div>
                  </div>
                  <div className="w-20 text-right">
                    <span className="text-primary font-bold">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Expected Returns */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/5 rounded-2xl p-6 md:p-8 flex flex-col justify-center"
          >
            <h3 className="text-xl font-bold mb-6">Expected Returns</h3>
            <div className="text-6xl md:text-7xl font-bold text-primary mb-4">8x</div>
            <p className="text-white/60 text-sm">
              Valuation growth by 2030 based on market expansion and revenue scaling
            </p>
          </motion.div>
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 bg-primary/20 rounded-2xl p-6 text-center max-w-4xl mx-auto"
        >
          <p className="text-white font-medium flex items-center justify-center gap-2">
            <span className="text-primary">⚡</span>
            Cubenz has fewer legacy baggage and more future-ready agility
          </p>
        </motion.div>
      </div>
    </section>
  );
};
