'use client'

import { useState } from 'react'

export default function Page() {
  const [activeCategory, setActiveCategory] = useState('SUV')

  const cars = [
    {
      name: 'Renault Austral Alpine',
      type: 'SUV',
      price: '1.890.000 TL',
      img: 'https://i.hizliresim.com/ivxnvco.jpg',
      year: '2023',
      km: '25.000',
      fuel: 'Hybrid',
      gear: 'Otomatik',
      paint: 'Boyasız',
      damage: 'Hatasız',
    },
    {
      name: 'Audi A4 Design',
      type: 'Sedan',
      price: '1.870.000 TL',
      img: 'https://i.hizliresim.com/7vt0z7n.jpg',
      year: '2018',
      km: '175.000',
      fuel: 'Benzin',
      gear: 'Otomatik',
      paint: '1 Parça Boyalı',
      damage: 'Tramersiz',
    },
    {
      name: 'Renault Captur Touch Plus',
      type: 'SUV',
      price: '1.369.000 TL',
      img: 'https://i.hizliresim.com/tq68573.jpg',
      year: '2023',
      km: '18.000',
      fuel: 'Benzin',
      gear: 'Otomatik',
      paint: 'Boyasız',
      damage: 'Hatasız',
    },
  ]

  const [selectedCar, setSelectedCar] = useState(cars[0])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">

      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-md bg-black/30">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex justify-between items-center">

          <div className="flex items-center gap-3 md:gap-4">

            <img
              src="/logo.png"
              alt="Önal Motors Logo"
              className="w-12 h-12 md:w-14 md:h-14 object-contain drop-shadow-[0_0_12px_rgba(255,140,0,0.45)]"
            />

            <h1 className="text-lg md:text-2xl font-bold tracking-wide whitespace-nowrap">
              <span className="text-white">ÖNAL </span>
              <span className="text-orange-500">MOTORS</span>
            </h1>

          </div>

          <a
            href="tel:05330852970"
            className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-xl font-semibold text-sm"
          >
            Ara
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        className="pt-28 md:pt-40 pb-16 md:pb-28 px-5 bg-cover bg-center relative text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Güvenle Araç Sahibi Olun
          </h2>

          <p className="text-zinc-200 text-base md:text-lg mb-8">
            Uygun fiyatlı, ekspertizli ve temiz araç seçenekleri
          </p>

          <a
            href="#cars"
            className="bg-blue-600 hover:bg-blue-500 px-7 py-3 rounded-xl font-bold text-sm md:text-base"
          >
            İlanları İncele
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="p-5 md:p-10">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Hakkımızda
        </h3>

        <p className="text-zinc-300 max-w-4xl mx-auto text-center leading-8 text-sm md:text-base">
          ÖNAL MOTORS olarak Diyarbakır’da uygun fiyatlı, güvenilir ve temiz ikinci el araç satış hizmeti sunuyoruz.
          Müşteri memnuniyeti, şeffaf ticaret ve kaliteli araç prensibiyle hizmet vermekteyiz.
        </p>
      </section>

      {/* INFO */}
      <section className="p-5 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">

          <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
            <h4 className="text-xl font-bold mb-2">Ekspertizli Araçlar</h4>
            <p className="text-zinc-300 text-sm">Kontrol edilmiş güvenilir araçlar</p>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
            <h4 className="text-xl font-bold mb-2">Uygun Fiyat</h4>
            <p className="text-zinc-300 text-sm">Her bütçeye uygun araç seçenekleri</p>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
            <h4 className="text-xl font-bold mb-2">Hızlı İşlem</h4>
            <p className="text-zinc-300 text-sm">Hızlı satış ve devir süreçleri</p>
          </div>

        </div>
      </section>

      {/* CARS */}
      <section id="cars" className="p-5 md:p-10">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Araçlarımız
        </h3>

        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {['SUV', 'Sedan', 'Hatchback'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl ${activeCategory === cat
                ? 'bg-blue-600'
                : 'bg-white/10 border border-white/10'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cars
            .filter((car) => car.type === activeCategory)
            .map((car) => (
              <div
                key={car.name}
                className="group bg-white/10 border border-white/10 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl hover:-translate-y-2 hover:shadow-blue-500/20 transition duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={car.img}
                    alt={car.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <p className="text-zinc-300 text-sm mb-2 uppercase tracking-widest">
                    {car.type}
                  </p>

                  <h4 className="text-2xl font-bold mb-3 leading-tight">
                    {car.name}
                  </h4>

                  <p className="text-3xl font-bold text-white mb-5">
                    {car.price}
                  </p>

                  <button
                    onClick={() => setSelectedCar(car)}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 py-3 rounded-2xl font-bold tracking-wide transition"
                  >
                    İncele
                  </button>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* DETAIL */}
      <section className="p-5 md:p-10">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-6">
          İlan Detayı
        </h3>

        <div className="max-w-5xl mx-auto bg-white/10 border border-white/10 rounded-2xl p-5 md:p-8">
          <img
            src={selectedCar.img}
            alt={selectedCar.name}
            className="w-full h-60 md:h-80 object-cover rounded-xl mb-6"
          />

          <h4 className="text-2xl md:text-3xl font-bold mb-2">
            {selectedCar.name}
          </h4>

          <p className="text-2xl font-bold mb-6">{selectedCar.price}</p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm md:text-base text-zinc-200">
            <div>Yıl: {selectedCar.year}</div>
            <div>KM: {selectedCar.km}</div>
            <div>Yakıt: {selectedCar.fuel}</div>
            <div>Vites: {selectedCar.gear}</div>
            <div>Boya: {selectedCar.paint}</div>
            <div>Durum: {selectedCar.damage}</div>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="p-5 md:p-10">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Bizi Ziyaret Edin
        </h3>

        <p className="text-center text-zinc-300 mb-6">
          Positive Galericiler Sitesi, Talaytepe, Sultan Sasa Bulvari K/22
          <br />
          Kayapinar / Diyarbakir
        </p>

        <div className="max-w-5xl mx-auto overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
          <iframe
            src="https://www.google.com/maps?q=Önal+Motors+Kayapinar+Diyarbakir&output=embed"
            width="100%"
            height="420"
            loading="lazy"
            className="w-full"
          ></iframe>
        </div>
      </section>
      {/* CONTACT */}
      <section className="p-5 md:p-10 text-center">
        <a
          href="https://wa.me/905330852970"
          className="bg-green-500 hover:bg-green-400 px-8 py-4 rounded-xl font-bold text-black"
        >
          WhatsApp İletişim
        </a>
      </section>

      <footer className="p-8 text-center text-zinc-400 text-sm">
        ÖNAL MOTORS • 05330852970 • Diyarbakır
      </footer>
    </div>
  )
}