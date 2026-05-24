export default function KMSupplyWebsite() {
  return (
    <div className="bg-[#0F0F0F] text-[#F8F8F6] min-h-screen font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">KM SUPPLY</h1>
            <p className="text-xs text-[#C8A96B] tracking-[4px] uppercase">
              Custom Branded Packaging
            </p>
          </div>

          <div className="hidden md:flex gap-8 text-sm">
            <a href="#services" className="hover:text-[#C8A96B] transition">
              Services
            </a>
            <a href="#industries" className="hover:text-[#C8A96B] transition">
              Industries
            </a>
            <a href="#process" className="hover:text-[#C8A96B] transition">
              Process
            </a>
            <a href="#contact" className="hover:text-[#C8A96B] transition">
              Contact
            </a>
          </div>

          <button className="bg-[#C8A96B] text-black px-5 py-3 rounded-2xl font-semibold hover:scale-105 transition duration-300 shadow-lg">
            Request Quote
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="uppercase tracking-[6px] text-[#C8A96B] mb-5 text-sm">
              Premium Hospitality Branding
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
              Custom Branded <br /> Wet Wipes For <br /> Modern Businesses
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
              Premium custom printed wet wipes for restaurants, hotels,
              lounges, cafés, salons, clinics, offices, and hospitality
              businesses across the United States.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-[#C8A96B] text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300">
                Request Pricing
              </button>

              <button className="border border-white/30 px-8 py-4 rounded-2xl hover:border-[#C8A96B] hover:text-[#C8A96B] transition duration-300">
                View Samples
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-14 text-sm text-gray-300">
              <div>✔ FDA Compliant</div>
              <div>✔ Nationwide Delivery</div>
              <div>✔ Custom Printing</div>
              <div>✔ QR Code Integration</div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-[#C8A96B]/20 blur-3xl rounded-full"></div>

            <div className="relative bg-[#1E1E1E] border border-[#2A2A2A] rounded-[36px] p-10 shadow-2xl">
              <div className="bg-black rounded-3xl p-8 space-y-5">
                <div className="flex justify-between items-center">
                  <span className="text-[#C8A96B] font-semibold tracking-[3px] text-sm uppercase">
                    Front Design
                  </span>
                  <span className="text-xs text-gray-500">Premium Print</span>
                </div>

                <div className="h-44 rounded-3xl bg-gradient-to-r from-black to-[#2A2A2A] flex items-center justify-center border border-[#333]">
                  <h2 className="text-3xl font-bold tracking-wider">
                    YOUR LOGO
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3">
                  <div className="bg-[#151515] border border-[#2A2A2A] rounded-2xl p-4">
                    <p className="text-[#C8A96B] text-sm mb-2">QR Code</p>
                    <div className="w-20 h-20 bg-white rounded-lg"></div>
                  </div>

                  <div className="bg-[#151515] border border-[#2A2A2A] rounded-2xl p-4 flex flex-col justify-center">
                    <p className="text-sm text-gray-400">Instagram</p>
                    <p className="font-semibold">@yourbusiness</p>

                    <p className="text-sm text-gray-400 mt-3">Website</p>
                    <p className="font-semibold">yourbusiness.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-[#141414]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#C8A96B] uppercase tracking-[5px] mb-4 text-sm">
              Why Businesses Choose Us
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Professional Branding Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Custom Printing',
                text: 'Add logos, websites, social media, phone numbers, and custom branding to every package.',
              },
              {
                title: 'QR Code Integration',
                text: 'Drive customers directly to menus, websites, booking pages, and online ordering.',
              },
              {
                title: 'Wholesale Orders',
                text: 'Flexible bulk ordering for restaurants, hotels, salons, cafés, and hospitality brands.',
              },
              {
                title: 'Nationwide Delivery',
                text: 'Production, customs, shipping, and delivery included across the United States.',
              },
              {
                title: 'Premium Packaging',
                text: 'Modern and clean packaging designed for premium customer presentation.',
              },
              {
                title: 'Fast Turnaround',
                text: 'Simple process from design approval to production and delivery.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-[28px] p-8 hover:border-[#C8A96B]/60 transition duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#C8A96B]/15 flex items-center justify-center mb-6 text-[#C8A96B] text-2xl">
                  ✦
                </div>

                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>

                <p className="text-gray-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#C8A96B] uppercase tracking-[5px] mb-4 text-sm">
            Industries We Work With
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-14">
            Built For Modern Hospitality
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              'Restaurants',
              'Hotels',
              'Lounges',
              'Cafés',
              'Salons',
              'Clinics',
              'Barbershops',
              'Retail Stores',
              'Offices',
              'Hospitality',
            ].map((industry, index) => (
              <div
                key={index}
                className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl py-8 hover:border-[#C8A96B] transition"
              >
                <p className="font-medium">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-24 px-6 bg-[#141414]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#C8A96B] uppercase tracking-[5px] mb-4 text-sm">
            Simple Ordering Process
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-20">
            From Logo To Delivery
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                number: '01',
                title: 'Send Your Logo',
                text: 'Send your logo, QR code, social media, or business information.',
              },
              {
                number: '02',
                title: 'Approve Design',
                text: 'We create a clean and professional custom packaging layout.',
              },
              {
                number: '03',
                title: 'Production & Delivery',
                text: 'Your order is produced and delivered directly to your business.',
              },
            ].map((step, index) => (
              <div
                key={index}
                className="bg-[#1E1E1E] rounded-[32px] border border-[#2A2A2A] p-10"
              >
                <p className="text-5xl font-bold text-[#C8A96B]/30 mb-8">
                  {step.number}
                </p>

                <h3 className="text-2xl font-semibold mb-5">{step.title}</h3>

                <p className="text-gray-400 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6">
        <div className="max-w-5xl mx-auto text-center bg-gradient-to-r from-[#1E1E1E] to-black border border-[#2A2A2A] rounded-[40px] p-14 shadow-2xl">
          <p className="text-[#C8A96B] uppercase tracking-[5px] mb-4 text-sm">
            Wholesale Pricing Available
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
            Premium Custom Packaging <br /> For Your Business
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Contact KM Supply for custom quotes, wholesale pricing, and
            nationwide delivery across the United States.
          </p>

          <button className="bg-[#C8A96B] text-black px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition duration-300">
            Request Custom Quote
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-[#2A2A2A] py-16 px-6 bg-black"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-3">KM SUPPLY</h2>

            <p className="text-[#C8A96B] tracking-[4px] uppercase text-sm mb-6">
              Custom Branded Packaging
            </p>

            <p className="text-gray-400 max-w-lg leading-relaxed">
              Premium custom branded wet wipes for restaurants, hotels,
              offices, clinics, salons, and hospitality businesses across the
              United States.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div>
              <h3 className="font-semibold mb-5 text-[#C8A96B]">Company</h3>

              <div className="space-y-3 text-gray-400">
                <p>Services</p>
                <p>Industries</p>
                <p>Wholesale Orders</p>
                <p>Request Quote</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-5 text-[#C8A96B]">Contact</h3>

              <div className="space-y-3 text-gray-400">
                <p>info@kmsupplyusa.com</p>
                <p>United States</p>
                <p>Nationwide Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
