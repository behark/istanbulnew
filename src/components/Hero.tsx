import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <Image
        src="/images/istanbul-bridge.jpg"
        alt="Bosphorus Bridge in Istanbul"
        fill
        priority
        className="object-cover object-[35%_center] sm:object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,12,20,0.82)_0%,rgba(15,33,52,0.62)_42%,rgba(112,72,24,0.48)_100%)]" />
      <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_18%_20%,rgba(226,188,108,0.32),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(163,214,255,0.14),transparent_24%),radial-gradient(circle_at_52%_78%,rgba(255,255,255,0.08),transparent_30%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 pt-24 sm:pt-28 text-center text-white">
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold font-[family-name:var(--font-playfair)] mb-4 leading-[0.95]">
          <span className="text-secondary">Istanbul</span> Restaurant
        </h1>

        <p className="text-xl sm:text-2xl lg:text-3xl font-light mb-3 opacity-90">
          Kebab &middot; Pide &middot; Lahmacun &middot; Baklava
        </p>

        <p className="text-lg sm:text-xl mb-8 sm:mb-10 text-secondary font-semibold italic">
          Authentische türkische Küche in Wels
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2 mb-8">
          <div className="flex text-secondary text-3xl sm:text-xl">
            <span>&#9733;</span>
            <span>&#9733;</span>
            <span>&#9733;</span>
            <span>&#9733;</span>
            <span className="opacity-60">&#9733;</span>
          </div>
          <span className="text-white/90 font-semibold text-xl sm:text-base">
            4,7 Sterne &middot; 143 Google Bewertungen
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#speisekarte"
            className="bg-secondary hover:bg-secondary-dark text-accent font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg w-full sm:w-auto"
          >
            🥙 Speisekarte ansehen
          </a>
          <a
            href="https://wa.me/436603440568"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg w-full sm:w-auto"
          >
            💬 WhatsApp Bestellen
          </a>
        </div>

        <div className="flex flex-col items-center gap-3">
          <p className="text-sm uppercase tracking-widest opacity-70">
            Auch bestellen über
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.foodora.at"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 px-6 py-3 rounded-xl transition-all flex items-center gap-2"
            >
              <span className="text-2xl">🩷</span>
              <span className="font-semibold">Foodora</span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
