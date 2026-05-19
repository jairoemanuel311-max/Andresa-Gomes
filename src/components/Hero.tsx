import { motion } from 'motion/react';

export default function Hero() {
  return (
    <div className="bg-pearl min-h-svh flex flex-col">
      <section className="flex-1 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] pt-[80px] overflow-hidden" aria-label="Apresentação">
        <div className="flex flex-col justify-center px-[8%] py-12 lg:py-24 relative">
          {/* Subtle decorative background SVG */}
          <div className="absolute top-10 left-10 opacity-5 pointer-events-none">
            <svg width="200" height="300" viewBox="0 0 100 150">
              <path d="M50 150 Q50 100 10 70 M50 120 Q80 80 90 40" stroke="#9A7B3F" fill="none" strokeWidth="0.5"/>
            </svg>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] uppercase tracking-[0.4em] text-gold font-semibold mb-6"
          >
            Franca — São Paulo
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-[clamp(3.5rem,6vw,4.5rem)] font-normal leading-[1.05] text-graphite mb-10"
          >
            A beleza que <br />
            <em className="italic text-gold not-italic">já existe</em> em você.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[1.1rem] text-gray-mid italic leading-relaxed mb-12 max-w-[40ch]"
          >
            Uma abordagem minimalista e personalizada para realçar sua saúde facial com precisão clínica e toque sensorial.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-8"
          >
            <a 
              href="https://wa.me/5516992460102?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
              target="_blank"
              rel="noopener"
              className="btn-primary px-10 py-4 text-[12px]"
            >
              Iniciar Protocolo
            </a>
            <div className="flex items-center gap-4">
              <div className="w-10 h-px bg-gold"></div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-gray-mid">Protocolos Exclusivos</span>
            </div>
          </motion.div>
        </div>

        <div className="relative p-10 lg:p-16 flex items-center justify-center">
          <div className="relative w-full h-full max-h-[700px]">
            {/* Decorative floating frame */}
            <div className="absolute -inset-4 border border-gold-line opacity-30 rounded-[60px] translate-x-4 translate-y-4 hidden md:block"></div>
            
            <div className="w-full h-full rounded-[60px] overflow-hidden shadow-soft relative bg-gray-light">
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/40 to-transparent z-10"></div>
              <motion.img
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="w-full h-full object-cover grayscale-[0.2] brightness-95"
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800"
                alt="Estética Facial"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Strip */}
      <section className="h-auto lg:h-40 bg-white border-t border-gray-light flex flex-col lg:flex-row items-start lg:items-center px-8 lg:px-12 justify-between py-10 lg:py-0 gap-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 w-full lg:w-auto">
          {[
            { num: '01', cat: 'Assinatura', name: 'Limpeza Profunda' },
            { num: '02', cat: 'Rejuvenescimento', name: 'Peeling Químico' },
            { num: '03', cat: 'Luminosidade', name: 'Hidratação Biofotônica' }
          ].map((item, i, arr) => (
            <div key={item.num} className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start lg:items-center">
              <div className="group cursor-pointer">
                <h3 className="text-[11px] uppercase tracking-[0.2em] text-gold mb-2 font-bold">{item.num}. {item.cat}</h3>
                <p className="font-serif text-lg text-graphite">{item.name}</p>
              </div>
              {i < arr.length - 1 && <div className="hidden lg:block h-12 w-[1px] bg-gray-light my-auto"></div>}
            </div>
          ))}
        </div>
        <div className="text-left lg:text-right w-full lg:w-auto">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gray-mid mb-2">Horário de Atendimento</p>
          <p className="font-serif italic text-graphite">Segunda — Sexta: 09h às 19h</p>
        </div>
      </section>
    </div>
  );
}
