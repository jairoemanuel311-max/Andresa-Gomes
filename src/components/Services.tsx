import { motion } from 'motion/react';

const SERVICES = [
  { id: 1, title: 'Limpeza de Pele', message: 'Olá! Gostaria de agendar uma Limpeza de Pele.' },
  { id: 2, title: 'Peeling Químico', message: 'Olá! Gostaria de agendar um Peeling Químico.' },
  { id: 3, title: 'Microagulhamento', message: 'Olá! Gostaria de agendar um Microagulhamento.' },
  { id: 4, title: 'Drenagem Facial', message: 'Olá! Gostaria de agendar uma Drenagem Facial.' }
];

export default function Services() {
  return (
    <section className="py-24 lg:py-32 bg-white" id="tratamentos" aria-labelledby="srv-title">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-baseline justify-between gap-8 mb-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.4em] text-gold font-semibold mb-6">Nossos Tratamentos</p>
            <span className="block w-14 h-px bg-gold-line mb-6"></span>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,3.5rem)] font-normal text-graphite leading-tight" id="srv-title">
              Assinatura<br />de Cuidados
            </h2>
          </div>
          <p className="text-[0.95rem] text-gray-mid max-w-[36ch] leading-relaxed lg:text-right italic">
            Cada protocolo é desenvolvido de forma individualizada, respeitando a singularidade de cada pele.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <motion.article 
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-pearl border border-gray-light rounded-2xl transition-all duration-500 hover:shadow-soft hover:-translate-y-2 p-10 flex flex-col justify-between items-center text-center"
            >
              <h3 className="font-serif text-2xl font-normal text-graphite mb-8">{service.title}</h3>
              <a 
                href={`https://wa.me/5516992460102?text=${encodeURIComponent(service.message)}`} 
                target="_blank" 
                rel="noopener"
                className="btn-primary w-full py-3 text-[11px]"
              >
                Agendar
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
