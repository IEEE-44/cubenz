import { motion } from "framer-motion";
import { Monitor, Zap, Mic, Wifi } from "lucide-react";

const comparisonData = [
  { advantage: "Next-Gen Tech Architecture", exicom: "Traditional", tirex: "Traditional", mindra: "Mid", ador: "Mid", cubenz: "Modern, modular, future-ready" },
  { advantage: "Speed of Implementation", exicom: "Slow/Moderate", tirex: "Moderate", mindra: "Slow", ador: "Slow", cubenz: "Rapid deployment + agile updates" },
  { advantage: "Cost Efficiency", exicom: "High CapEx", tirex: "High", mindra: "Medium", ador: "Medium", cubenz: "Optimized cost structure" },
  { advantage: "Customization Flexibility", exicom: "Rigid", tirex: "Limited", mindra: "Medium", ador: "Medium", cubenz: "High flexibility" },
  { advantage: "Focus on User Experience", exicom: "Moderate", tirex: "Basic", mindra: "Basic", ador: "Basic", cubenz: "Designed around user-first workflows" },
  { advantage: "Emerging Market Adaptability", exicom: "Slow", tirex: "Slow", mindra: "Slow", ador: "Slow", cubenz: "High" },
  { advantage: "Innovation Pace", exicom: "Annual", tirex: "Annual", mindra: "Slow", ador: "Slow", cubenz: "Fast, iterative" },
  { advantage: "Team Agility", exicom: "Large & slow", tirex: "Large & slow", mindra: "Traditional", ador: "Traditional", cubenz: "High agility" },
  { advantage: "Long-Term Scalability", exicom: "Good", tirex: "Good", mindra: "Good", ador: "Good", cubenz: "Excellent – architected for future load" },
];

const usps = [
  { icon: Monitor, title: "SmartVision", description: "Intelligent vehicle identification system" },
  { icon: Zap, title: "AutoPay Connect", description: "FASTag style charging payments" },
  { icon: Mic, title: "VoiceCharge", description: "Voice activated interface" },
  { icon: Wifi, title: "Deep IoT", description: "Real time intelligence & monitoring" },
];

export const CompetitiveEdge = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Competitive Edge
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">Cubenz vs Established Players</h2>
          <p className="text-muted-foreground text-lg">
            At just 1.5 years, competing on innovation & agility
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="overflow-x-auto mb-20"
        >
          <table className="w-full min-w-[800px] border-collapse bg-card rounded-xl overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="p-4 text-left text-sm font-semibold">Advantage</th>
                <th className="p-4 text-center text-sm font-semibold">Exicom</th>
                <th className="p-4 text-center text-sm font-semibold">Tirex</th>
                <th className="p-4 text-center text-sm font-semibold">Mindra</th>
                <th className="p-4 text-center text-sm font-semibold">Ador</th>
                <th className="p-4 text-center text-sm font-semibold">Cubenz</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr 
                  key={index} 
                  className={`${index % 2 === 0 ? "bg-muted/30" : "bg-card"} hover:bg-muted/50 transition-colors`}
                >
                  <td className="p-4 text-sm font-medium text-foreground border-b border-border">{row.advantage}</td>
                  <td className="p-4 text-center text-sm text-muted-foreground border-b border-border">{row.exicom}</td>
                  <td className="p-4 text-center text-sm text-muted-foreground border-b border-border">{row.tirex}</td>
                  <td className="p-4 text-center text-sm text-muted-foreground border-b border-border">{row.mindra}</td>
                  <td className="p-4 text-center text-sm text-muted-foreground border-b border-border">{row.ador}</td>
                  <td className="p-4 text-center text-sm font-medium text-primary bg-primary/5 border-b border-border">{row.cubenz}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Our USPs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-foreground">Our USPs</h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {usps.map((usp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl text-center py-8 px-4 border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-sky rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                <usp.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{usp.title}</h4>
              <p className="text-xs text-muted-foreground">{usp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
