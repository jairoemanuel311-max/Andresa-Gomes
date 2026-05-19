export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-graphite py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-gray-mid/20">
          <div className="text-center md:text-left">
            <span className="font-serif text-xl tracking-wider text-pearl block leading-tight">
              Florence
            </span>
            <span className="font-sans text-[0.58rem] tracking-[0.22em] uppercase text-gold-light mt-1 block">
               Estética Facial · Andresa Gomes
            </span>
          </div>

          <nav>
            <ul className="flex gap-8 list-none">
              <li>
                <a 
                  href="https://www.instagram.com/andresagomesbeauty?igsh=bmQ5MGR5aWRraDNq" 
                  target="_blank"
                  rel="noopener"
                  className="text-[0.72rem] tracking-[0.16em] uppercase text-gray-mid hover:text-gold-light transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/5516992460102" 
                  target="_blank"
                  rel="noopener"
                  className="text-[0.72rem] tracking-[0.16em] uppercase text-gray-mid hover:text-gold-light transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[0.72rem] text-gray-mid tracking-tight">
          <p>© {year} Florence Estética Facial. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-pearl transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-pearl transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
