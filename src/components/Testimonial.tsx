import { motion } from 'motion/react';

export default function Testimonial() {
  return (
    <section className="bg-graphite py-20 lg:py-24 text-center overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <blockquote className="font-serif italic text-[clamp(1.3rem,2.5vw,1.8rem)] text-pearl max-w-[50ch] mx-auto leading-relaxed mb-10">
            "Minha experiência na Florence mudou não só a minha pele, mas a forma como eu me cuido diariamente. O atendimento da Andresa é impecável."
          </blockquote>
          <footer className="text-[0.72rem] tracking-[0.2em] uppercase text-gold-light">
            — Marianna Silveira, Franca SP
          </footer>
        </motion.div>
      </div>
    </section>
  );
}
