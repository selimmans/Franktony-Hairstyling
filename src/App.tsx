import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Menu, X, Star } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Header height + padding
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[var(--color-brand-bg)] shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div 
            className="font-serif text-2xl font-medium tracking-tight cursor-pointer text-[var(--color-brand-ink)]"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            FrankTony
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide uppercase text-gray-600">
            <button onClick={() => scrollToSection('about')} className="hover:text-[var(--color-brand-ink)] transition-colors">About</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-[var(--color-brand-ink)] transition-colors">Services</button>
            <button onClick={() => scrollToSection('reviews')} className="hover:text-[var(--color-brand-ink)] transition-colors">Reviews</button>
            <button onClick={() => scrollToSection('visit')} className="hover:text-[var(--color-brand-ink)] transition-colors">Visit</button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 -mr-2 text-[var(--color-brand-ink)]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[var(--color-brand-bg)] pt-24 px-6 flex flex-col space-y-6 text-lg font-serif">
          <button onClick={() => scrollToSection('about')} className="text-left py-2 border-b border-[var(--color-brand-accent-light)]">About</button>
          <button onClick={() => scrollToSection('services')} className="text-left py-2 border-b border-[var(--color-brand-accent-light)]">Services</button>
          <button onClick={() => scrollToSection('reviews')} className="text-left py-2 border-b border-[var(--color-brand-accent-light)]">Reviews</button>
          <button onClick={() => scrollToSection('visit')} className="text-left py-2 border-b border-[var(--color-brand-accent-light)]">Visit Us</button>
        </div>
      )}

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 md:pt-48 md:pb-24 px-6 md:px-12 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 space-y-8 z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-[var(--color-brand-ink)] font-serif">
              A trusted barber in Streetsville
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-md leading-relaxed">
              Proudly operating at the Streetsville Center Plaza for 50 years. Quality cuts, honest prices, and a place where people keep coming back.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="tel:9058262367" 
                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 bg-[var(--color-brand-ink)] text-white font-medium hover:bg-gray-800 active:bg-gray-900 transition-colors rounded-md"
              >
                <Phone size={18} className="mr-2" />
                (905) 826-2367
              </a>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=FrankTony+Hairstyling,+128+Queen+St+S,+Mississauga,+ON" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 border border-gray-300 text-gray-800 font-medium hover:border-gray-400 hover:bg-gray-50 active:bg-gray-100 transition-colors rounded-md"
              >
                <MapPin size={18} className="mr-2" />
                Get Directions
              </a>
            </div>
            <div className="pt-2">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=FrankTony+Hairstyling,+128+Queen+St+S,+Mississauga,+ON"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-[var(--color-brand-ink)] uppercase tracking-wider font-medium transition-colors"
              >
                128 Queen St S #18, Mississauga
              </a>
            </div>
          </div>
          <div className="w-full md:w-1/2 relative">
            <div className="aspect-[4/5] md:aspect-[4/4.5] bg-gray-200 rounded-lg overflow-hidden relative shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=800&h=1000" 
                alt="FrankTony Hairstyling Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/5"></div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="w-full h-px bg-[var(--color-brand-accent-light)] opacity-70"></div>
        </div>

        {/* About Section */}
        <section id="about" className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24">
          <div className="w-full md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-serif leading-tight text-[var(--color-brand-ink)]">A 50-Year Tradition</h2>
            <div className="w-8 h-px bg-[var(--color-brand-accent)] mt-6"></div>
          </div>
          <div className="w-full md:w-2/3 space-y-6 text-lg text-gray-600 leading-relaxed font-light">
            <p>
              The Frank Tony Barber Shop has proudly operated at the Streetsville Center Plaza since the plaza was built, remaining an important downtown fixture in Streetsville.
            </p>
            <p>
              Purchased and renovated in 2007, we've kept our classic traditions while evolving to match the latest styles and pace. Located conveniently between Eglinton Ave and Highway 401, it's the perfect stop for your lunch hour on a busy day.
            </p>
            <p>
              Jessie has been cutting hair in the community for years, known for consistency, attention to detail, and making every visit comfortable.
            </p>
            <p className="font-medium text-[var(--color-brand-ink)] pt-4">
              It's simple: excellent service, competitive pricing, and an eye for detail.
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="w-full h-px bg-[var(--color-brand-accent-light)] opacity-70"></div>
        </div>

        {/* Services Section */}
        <section id="services" className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24">
          <div className="w-full md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-serif leading-tight text-[var(--color-brand-ink)]">Services</h2>
            <div className="w-8 h-px bg-[var(--color-brand-accent)] mt-6"></div>
            <p className="mt-6 text-gray-600 font-light leading-relaxed">
              Specializing in the core aspects of the tonsorial art. Our top-notch barbers offer excellent service with an eye for detail.
            </p>
          </div>
          
          <div className="w-full md:w-2/3">
            <div className="flex flex-col gap-y-6">
              <div className="flex justify-between items-end border-b border-gray-200 pb-4">
                <span className="text-lg font-medium text-[var(--color-brand-ink)]">Famous Hot Towel Shaves</span>
              </div>
              <div className="flex justify-between items-end border-b border-gray-200 pb-4">
                <span className="text-lg font-medium text-[var(--color-brand-ink)]">Business Haircuts</span>
              </div>
              <div className="flex justify-between items-end border-b border-gray-200 pb-4">
                <span className="text-lg font-medium text-[var(--color-brand-ink)]">Fades & Tapers</span>
              </div>
              <div className="flex justify-between items-end border-b border-gray-200 pb-4">
                <span className="text-lg font-medium text-[var(--color-brand-ink)]">Modern Cuts (Mohawk, Shaggy, Spiky)</span>
              </div>
            </div>
            
            <div className="mt-12 space-y-3">
              <p className="text-[var(--color-brand-accent)] tracking-wide text-sm font-medium uppercase">
                Boy, Student, and Senior discounts always apply.
              </p>
              <p className="text-gray-500 uppercase tracking-widest text-xs font-medium">
                For appointments please call (905) 826-2367.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="w-full h-px bg-[var(--color-brand-accent-light)] opacity-70"></div>
        </div>

        {/* Reviews Section */}
        <section id="reviews" className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto">
          <div className="mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl font-serif leading-tight text-[var(--color-brand-ink)]">What Clients Say</h2>
            <div className="w-8 h-px bg-[var(--color-brand-accent)] mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
            <div className="flex flex-col">
              <div className="flex text-[var(--color-brand-accent)] mb-4 opacity-80">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-lg text-gray-600 leading-loose italic font-serif">
                "Wonderful experience. Jessie is extremely professional and cut my hair exactly how I intended. Very affordable as well. Best barber in Streetsville."
              </p>
            </div>
            
            <div className="flex flex-col md:pt-8">
              <div className="flex text-[var(--color-brand-accent)] mb-4 opacity-80">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-lg text-gray-600 leading-loose italic font-serif">
                "Jesse is a true professional and I will not let anyone else cut my hair. It's also one of the few times I can have a genuine, respectful conversation while getting a haircut."
              </p>
            </div>

            <div className="flex flex-col">
              <div className="flex text-[var(--color-brand-accent)] mb-4 opacity-80">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-lg text-gray-600 leading-loose italic font-serif">
                "I've been getting my hair cut here for 15 years because they always do such a good job. Jessie matches your energy and makes the whole experience comfortable. Highly recommended."
              </p>
            </div>

            <div className="flex flex-col md:pt-8">
              <div className="flex text-[var(--color-brand-accent)] mb-4 opacity-80">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-lg text-gray-600 leading-loose italic font-serif">
                "Got a clean fade at a price that can't be beat in the Streetsville area."
              </p>
            </div>
          </div>
        </section>

        {/* Hours & Location */}
        <section id="visit" className="py-16 md:py-24 bg-[#2A2A2A] text-white px-6 md:px-12">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div>
                <h2 className="text-3xl md:text-4xl mb-6 font-serif">Visit Us</h2>
                <div className="w-8 h-px bg-[var(--color-brand-accent)] opacity-70"></div>
              </div>

              <div className="space-y-8 font-light">
                <div className="flex items-start">
                  <MapPin className="mr-4 mt-1 text-[var(--color-brand-accent)] opacity-80" size={20} />
                  <div>
                    <h3 className="text-lg font-medium mb-2 text-gray-100">Location</h3>
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=FrankTony+Hairstyling,+128+Queen+St+S,+Mississauga,+ON"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-white leading-relaxed transition-colors block"
                    >
                      Streetsville Center Plaza<br />
                      128 Queen St S #18<br />
                      Mississauga, ON L5M 1K8
                    </a>
                    <p className="text-sm text-gray-400 mt-2 leading-relaxed max-w-sm">
                      Located in the financial district on Mississauga Road (Queen St S) between Eglinton Ave and Highway 401.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="mr-4 mt-1 text-[var(--color-brand-accent)] opacity-80" size={20} />
                  <div>
                    <h3 className="text-lg font-medium mb-2 text-gray-100">Contact</h3>
                    <a href="tel:9058262367" className="text-gray-300 hover:text-white transition-colors">
                      (905) 826-2367
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="mr-4 mt-1 text-[var(--color-brand-accent)] opacity-80" size={20} />
                  <div>
                    <h3 className="text-lg font-medium mb-2 text-gray-100">Hours</h3>
                    <ul className="text-gray-300 space-y-2">
                      <li className="flex justify-between w-56">
                        <span>Mon – Fri:</span>
                        <span>9:30 AM – 6:00 PM</span>
                      </li>
                      <li className="flex justify-between w-56">
                        <span>Saturday:</span>
                        <span>9:30 AM – 5:00 PM</span>
                      </li>
                      <li className="flex justify-between w-56 text-gray-500">
                        <span>Sunday:</span>
                        <span>Closed</span>
                      </li>
                      <li className="flex justify-between w-56 text-gray-500 pt-2 border-t border-gray-700 mt-2">
                        <span>Statutory Holidays:</span>
                        <span>Closed</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs uppercase tracking-widest text-[var(--color-brand-accent)] font-medium opacity-80">
                  Shop will be closed on all national statutory holidays
                </p>
              </div>
            </div>

            <a 
              href="https://www.google.com/maps/search/?api=1&query=FrankTony+Hairstyling,+128+Queen+St+S,+Mississauga,+ON"
              target="_blank"
              rel="noopener noreferrer"
              className="h-[350px] md:h-[450px] w-full bg-gray-800 rounded-lg overflow-hidden relative shadow-sm block group"
            >
              <img 
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800&h=600" 
                alt="FrankTony Hairstyling Storefront" 
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-[#2A2A2A]/80 backdrop-blur-sm p-6 border border-white/10 text-center rounded-sm">
                  <MapPin size={24} className="mx-auto mb-2 text-[var(--color-brand-accent)]" />
                  <span className="font-medium tracking-wide uppercase text-xs text-white">Streetsville</span>
                </div>
              </div>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#222222] text-gray-400 py-12 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-2xl text-gray-200">
            FrankTony
          </div>
          <div className="text-sm text-center md:text-right font-light">
            <a 
              href="https://www.google.com/maps/search/?api=1&query=FrankTony+Hairstyling,+128+Queen+St+S,+Mississauga,+ON"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-200 transition-colors block"
            >
              <p>Streetsville Center Plaza</p>
              <p>128 Queen St S #18, Mississauga, ON</p>
            </a>
            <p className="mt-1">
              <a href="tel:9058262367" className="hover:text-gray-200 transition-colors">(905) 826-2367</a>
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-xs uppercase tracking-widest opacity-60">
          Serving the Streetsville community
        </div>
      </footer>
    </div>
  );
}
