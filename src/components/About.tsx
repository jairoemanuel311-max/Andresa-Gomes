import { motion } from 'motion/react';

export default function About() {
  return (
    <section className="py-24 lg:py-32 bg-pearl" id="sobre">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-[60px] overflow-hidden shadow-soft"
            >
              <img 
                src="https://lh3.googleusercontent.com/d/1I5vlMxKR1bHbBnhVcO95dNeOi3bK-oWk" 
                alt="Andresa Gomes - Esteticista Facial"
                className="w-full aspect-[4/5] object-cover object-top grayscale-[0.3]"
              />
              <span className="absolute top-6 right-6 font-serif text-3xl text-gold opacity-70 tracking-widest">
                AG
              </span>
            </motion.div>
            
            {/* Decorative frame */}
            <div className="absolute inset-4 -bottom-4 -right-4 border border-gold-line -z-10 hidden md:block"></div>
          </div>

          <div className="flex flex-col">
            <p className="text-[0.68rem] tracking-[0.28em] uppercase text-gold mb-4">Sobre a Especialista</p>
            <span className="block w-14 h-px bg-gold-line mb-6"></span>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-normal text-graphite leading-tight mb-8">
              Andresa Gomes
            </h2>
            
            <div className="space-y-6 text-[0.95rem] text-gray-mid leading-relaxed">
              <p>
                Com mais de 8 anos de experiência dedicada à estética facial, Andresa Gomes acredita que o cuidado com a pele vai além da superfície. Seu trabalho é fundado na junção entre ciência estética e bem-estar sensorial.
              </p>
              <p>
                Especialista em cosmetologia avançada e protocolos de rejuvenescimento natural, sua missão é revelar a melhor versão da pele de suas clientes, preservando sempre a naturalidade e a harmonia facial.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 mt-12 pt-8 border-t border-gray-light">
              <div>
                <span className="font-serif text-3xl text-gold block mb-1">8+</span>
                <span className="text-[0.72rem] tracking-[0.12em] uppercase text-gray-mid">Anos de Experiência</span>
              </div>
              <div>
                <span className="font-serif text-3xl text-gold block mb-1">2k+</span>
                <span className="text-[0.72rem] tracking-[0.12em] uppercase text-gray-mid">Peles Transformadas</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
