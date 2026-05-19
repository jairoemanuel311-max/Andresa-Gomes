import { MapPin, Phone, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Location() {
  return (
    <section className="py-24 lg:py-32 bg-white" id="localizacao">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          <div className="order-2 lg:order-1">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="aspect-[4/3] border border-gray-light rounded-[40px] overflow-hidden bg-pearl shadow-soft"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119280.40798132924!2d-47.46914595859374!3d-20.5363402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b05f69201f8021%3A0xc3f83733a4115e8b!2sFranca%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1716121400000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(1) contrast(0.9)' }} 
                allowFullScreen 
                loading="lazy" 
                className="hover:grayscale-0 transition-all duration-700"
                title="Localização Florence Estética Facial"
              ></iframe>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-[0.68rem] tracking-[0.28em] uppercase text-gold mb-4">Visite-nos</p>
            <span className="block w-14 h-px bg-gold-line mb-6"></span>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-normal text-graphite leading-tight mb-12">
              Espaço Florence
            </h2>

            <div className="space-y-10">
              <div className="flex gap-4">
                <MapPin className="text-gold mt-1 flex-shrink-0" size={20} />
                <div>
                  <span className="block text-[0.68rem] tracking-[0.18em] uppercase text-gold mb-1">Endereço</span>
                  <p className="text-[0.88rem] text-graphite leading-relaxed">
                    Av. Major Nicácio, 1200 · Edifício Platinum, Sala 402<br />
                    Franca — SP, CEP 14400-000
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="text-gold mt-1 flex-shrink-0" size={20} />
                <div>
                  <span className="block text-[0.68rem] tracking-[0.18em] uppercase text-gold mb-1">Atendimento</span>
                  <p className="text-[0.88rem] text-graphite leading-relaxed">
                    Segunda a Sexta: 09h às 19h<br />
                    Sábados: 09h às 13h
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="text-gold mt-1 flex-shrink-0" size={20} />
                <div>
                  <span className="block text-[0.68rem] tracking-[0.18em] uppercase text-gold mb-1">Contato</span>
                  <p className="text-[0.88rem] text-graphite leading-relaxed">
                    (16) 99246-0102
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a 
                href="https://wa.me/5516992460102" 
                target="_blank" 
                rel="noopener"
                className="btn-primary"
              >
                Como Chegar
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
