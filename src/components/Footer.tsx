import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import cubenzLogo from "@/assets/cubenz-logo.jpg";

export const Footer = () => {
  return (
    <footer>
      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
                Let's Build India's Electric Future<br />Together
              </h2>
              <p className="text-primary-foreground/80 mb-6">
                Get in touch to learn more about investment opportunities
              </p>
              <a
                href="https://www.cubenzpower.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-foreground/10 text-primary-foreground rounded-full border border-primary-foreground/30 hover:bg-primary-foreground/20 hover:scale-105 transition-all duration-300"
              >
                <Globe className="w-4 h-4" />
                www.cubenzpower.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center lg:text-right"
            >
              <img 
                src={cubenzLogo} 
                alt="Cubenz - Power Reimagined" 
                className="h-16 w-auto rounded-lg shadow-lg"
              />
              <p className="text-primary-foreground font-semibold mt-4">Power Reimagined</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <div className="bg-navy py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/60 text-sm">
            © 2025 Cubenz. All rights reserved. Powering India's Electric Mobility Revolution.
          </p>
        </div>
      </div>
    </footer>
  );
};
