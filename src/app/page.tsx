"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Phone, Mail, MapPin, CalendarPlus } from "lucide-react";

type Service = {
  name: string;
  price: number;
};

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dogName: "",
    breed: "",
    notes: "",
    date: ""
  });
  
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const servicesList: Service[] = [
    { name: "Kupanje i sušenje", price: 15 },
    { name: "Šišanje", price: 25 },
    { name: "Trimanje", price: 30 },
    { name: "Rezanje noktiju", price: 5 },
    { name: "Čišćenje ušiju", price: 5 },
    { name: "Raspetljavanje dlake", price: 10 }
  ];

  const handleServiceToggle = (service: Service) => {
    setSelectedServices(prev => 
      prev.some(s => s.name === service.name) 
        ? prev.filter(s => s.name !== service.name) 
        : [...prev, service]
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const totalPrice = selectedServices.reduce((sum, service) => sum + service.price, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      alert("Molimo odaberite barem jednu uslugu.");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...formData, 
          services: selectedServices.map(s => s.name),
          totalPrice 
        })
      });
      
      if (!response.ok) throw new Error("Došlo je do greške");
      
      setSubmitSuccess(true);
    } catch (error) {
      console.error(error);
      alert("Došlo je do pogreške prilikom slanja. Pokušajte ponovno.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate Google Calendar Link for the UI (Optional but handy for user)
  const generateGoogleCalendarLink = () => {
    const text = encodeURIComponent(`Termin za šišanje psa: ${formData.dogName}`);
    let dates = "";
    if (formData.date) {
      const d = new Date(formData.date);
      // Format as YYYYMMDDTHHmmssZ
      const dateStr = d.toISOString().replace(/-|:|\.\d\d\d/g, "");
      const endDate = new Date(d.getTime() + 60 * 60 * 1000).toISOString().replace(/-|:|\.\d\d\d/g, "");
      dates = `&dates=${dateStr}/${endDate}`;
    }
    const details = encodeURIComponent(`Usluge: ${selectedServices.map(s => s.name).join(", ")}\nCijena: ${totalPrice}€\nNapomena: ${formData.notes}`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&details=${details}${dates}`;
  };

  return (
    <div className="min-h-screen">
      <header className="container mx-auto px-6 py-8 flex justify-between items-center">
        <div className="font-serif text-2xl font-bold tracking-tight text-stone-800">
          Pseći <span className="text-stone-500 italic">Salon</span>
        </div>
        <nav className="hidden md:flex gap-8 text-stone-600 text-sm font-medium tracking-wide">
          <a href="#paketi" className="hover:text-stone-900 transition-colors">USLUGE</a>
          <a href="#termin" className="hover:text-stone-900 transition-colors">REZERVACIJE</a>
          <a href="#kontakt" className="hover:text-stone-900 transition-colors">KONTAKT</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-12 pb-24 md:pt-20 md:pb-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-stone-900 leading-tight mb-6">
              Vrhunska njega <br/>za vašeg <span className="italic text-stone-600">ljubimca</span>.
            </h1>
            <p className="text-stone-600 text-lg md:text-xl mb-10 leading-relaxed max-w-lg">
              Pružamo luksuzno iskustvo šišanja i njege u mirnom okruženju. Vaš pas zaslužuje tretman s 5 zvjezdica.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#termin" className="bg-stone-900 text-[#f5f3ef] px-8 py-4 rounded-2xl font-medium tracking-wide hover:bg-stone-800 transition-all shadow-lg shadow-stone-900/20 text-center flex items-center justify-center">
                Rezerviraj termin
              </a>
              <a href="#paketi" className="bg-white/50 text-stone-900 px-8 py-4 rounded-2xl font-medium tracking-wide hover:bg-white transition-all shadow-sm text-center flex items-center justify-center border border-stone-200/50">
                Saznaj više
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="relative h-64 rounded-3xl overflow-hidden shadow-2xl shadow-stone-900/10">
                  <Image src="https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&q=80" alt="Sretan pas" fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
                </div>
                <div className="relative h-48 rounded-3xl overflow-hidden shadow-2xl shadow-stone-900/10">
                  <Image src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80" alt="Njega psa" fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="relative h-48 rounded-3xl overflow-hidden shadow-2xl shadow-stone-900/10">
                  <Image src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80" alt="Pranje psa" fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
                </div>
                <div className="relative h-64 rounded-3xl overflow-hidden shadow-2xl shadow-stone-900/10">
                  <Image src="https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&q=80" alt="Šišanje psa" fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="paketi" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-4xl font-bold text-stone-900 mb-4">Naši paketi</h2>
            <p className="text-stone-500 text-lg">Odaberite savršen tretman prilagođen potrebama vašeg krznenog prijatelja.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {/* Basic Card */}
            <div className="bg-[#f5f3ef]/50 rounded-[2rem] p-8 border border-stone-200">
              <div className="mb-8">
                <h3 className="text-xl font-bold text-stone-900 mb-2">Osvježenje</h3>
                <p className="text-stone-500 text-sm h-10">Idealan za tjedno održavanje čistoće.</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-bold text-stone-900">30</span>
                  <span className="text-stone-500">€</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                {['Kupanje šamponom', 'Sušenje i češljanje', 'Čišćenje ušiju', 'Parfem za pse'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-stone-700">
                    <Check className="w-5 h-5 text-stone-400 shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#termin" className="block w-full py-3 px-6 rounded-xl border border-stone-300 text-center text-stone-800 font-medium hover:bg-stone-100 transition-colors">
                Odaberi paket
              </a>
            </div>

            {/* Standard Card */}
            <div className="bg-stone-900 rounded-[2rem] p-8 shadow-2xl shadow-stone-900/20 md:-mt-8 md:mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-stone-100 text-stone-900 text-[10px] font-bold px-3 py-1.5 rounded-bl-xl tracking-wider">
                NAJPOPULARNIJE
              </div>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">Potpuna Njega</h3>
                <p className="text-stone-400 text-sm h-10">Kompletan tretman za besprijekoran izgled.</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-bold text-white">50</span>
                  <span className="text-stone-400">€</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                {['Sve iz Osvježenje paketa', 'Šišanje po standardu', 'Rezanje noktiju', 'Njega šapa i mekuši', 'Izbrijavanje jastučića'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-stone-200">
                    <Check className="w-5 h-5 text-stone-500 shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#termin" className="block w-full py-3 px-6 rounded-xl bg-white text-center text-stone-900 font-medium hover:bg-stone-100 transition-colors">
                Odaberi paket
              </a>
            </div>

            {/* Premium Card */}
            <div className="bg-[#f5f3ef]/50 rounded-[2rem] p-8 border border-stone-200">
              <div className="mb-8">
                <h3 className="text-xl font-bold text-stone-900 mb-2">Spa & Relax</h3>
                <p className="text-stone-500 text-sm h-10">Luksuzni tretman za maksimalno opuštanje.</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-bold text-stone-900">75</span>
                  <span className="text-stone-500">€</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                {['Sve iz Potpune Njege', 'Masaža i spa kupka', 'Tretman protiv linjanja', 'Aromaterapija', 'Fotografija ljubimca'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-stone-700">
                    <Check className="w-5 h-5 text-stone-400 shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#termin" className="block w-full py-3 px-6 rounded-xl border border-stone-300 text-center text-stone-800 font-medium hover:bg-stone-100 transition-colors">
                Odaberi paket
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="termin" className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-stone-200/50">
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl font-bold text-stone-900 mb-4">Zatraži termin</h2>
              <p className="text-stone-500 max-w-lg mx-auto text-lg">
                Ispunite formu i odaberite željene usluge.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Left Side: Inputs */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Vaše ime *</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-[#f5f3ef] border-transparent rounded-xl px-4 py-3.5 focus:bg-white focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all outline-none text-stone-800 placeholder:text-stone-400" placeholder="Ivan Horvat" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Ime psa *</label>
                    <input required type="text" name="dogName" value={formData.dogName} onChange={handleChange} className="w-full bg-[#f5f3ef] border-transparent rounded-xl px-4 py-3.5 focus:bg-white focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all outline-none text-stone-800 placeholder:text-stone-400" placeholder="Max" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Email *</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-[#f5f3ef] border-transparent rounded-xl px-4 py-3.5 focus:bg-white focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all outline-none text-stone-800 placeholder:text-stone-400" placeholder="ivan@email.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Telefon *</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-[#f5f3ef] border-transparent rounded-xl px-4 py-3.5 focus:bg-white focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all outline-none text-stone-800 placeholder:text-stone-400" placeholder="091 234 5678" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Datum (okvirno)</label>
                    <input type="datetime-local" name="date" value={formData.date} onChange={handleChange} required className="w-full bg-[#f5f3ef] border-transparent rounded-xl px-4 py-3.5 focus:bg-white focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all outline-none text-stone-800" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Pasmina</label>
                    <input type="text" name="breed" value={formData.breed} onChange={handleChange} className="w-full bg-[#f5f3ef] border-transparent rounded-xl px-4 py-3.5 focus:bg-white focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all outline-none text-stone-800 placeholder:text-stone-400" placeholder="Zlatni retriver" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-700">Dodatne napomene</label>
                  <textarea name="notes" value={formData.notes} onChange={handleChange} rows={3} className="w-full bg-[#f5f3ef] border-transparent rounded-xl px-4 py-3.5 focus:bg-white focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all outline-none resize-none text-stone-800 placeholder:text-stone-400" placeholder="Ima alergiju na šampon..." />
                </div>
              </div>

              {/* Right Side: Services & Submit */}
              <div className="flex flex-col h-full bg-[#f5f3ef]/30 p-8 rounded-3xl border border-stone-100">
                <div className="mb-6">
                  <label className="text-sm font-medium text-stone-700 block mb-4">Odaberite usluge *</label>
                  <div className="flex flex-wrap gap-2.5">
                    {servicesList.map(service => {
                      const isSelected = selectedServices.some(s => s.name === service.name);
                      return (
                        <button
                          key={service.name}
                          type="button"
                          onClick={() => handleServiceToggle(service)}
                          className={`px-4 py-2 rounded-full font-medium transition-all duration-200 border flex items-center gap-2 ${
                            isSelected
                              ? 'bg-stone-900 text-white border-stone-900 shadow-md transform scale-[1.02]'
                              : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:bg-stone-50'
                          }`}
                        >
                          <span className="text-sm">{service.name}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'}`}>
                            {service.price}€
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-stone-200/50">
                  {/* Total Price Display */}
                  <div className="flex justify-between items-end mb-6">
                    <span className="text-stone-500 text-sm">Ukupna procjena:</span>
                    <div className="text-3xl font-serif font-bold text-stone-900">
                      {totalPrice}€
                    </div>
                  </div>

                  {submitSuccess ? (
                    <div className="bg-green-50 text-green-800 p-6 rounded-2xl flex flex-col items-center justify-center gap-3 border border-green-100 text-center">
                      <Check className="w-8 h-8 text-green-600 mb-2" />
                      <span className="font-medium text-green-900">Zahtjev je uspješno poslan!</span>
                      <p className="text-sm text-green-700 mb-4">Poslali smo vam potvrdu na email.</p>
                      
                      <a href={generateGoogleCalendarLink()} target="_blank" rel="noopener noreferrer" className="bg-white text-green-800 border border-green-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-50 transition-colors flex items-center gap-2">
                        <CalendarPlus className="w-4 h-4" />
                        Dodaj u Google Kalendar
                      </a>
                    </div>
                  ) : (
                    <button 
                      type="submit" 
                      disabled={isSubmitting || selectedServices.length === 0}
                      className="w-full bg-stone-900 text-[#f5f3ef] py-4 rounded-2xl font-medium tracking-wide hover:bg-stone-800 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-lg shadow-stone-900/20 disabled:opacity-50 disabled:hover:translate-y-0 flex justify-center items-center h-[60px]"
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      ) : (
                        "Pošalji zahtjev"
                      )}
                    </button>
                  )}
                  <p className="text-center text-xs text-stone-500 mt-5">
                    Ovo je informativni upit i ne obvezuje na plaćanje odmah.
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontakt" className="bg-stone-900 text-stone-400 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 items-center text-center md:text-left">
            <div>
              <div className="font-serif text-2xl font-bold tracking-tight text-white mb-4">
                Pseći <span className="text-stone-500 italic">Salon</span>
              </div>
              <p className="text-sm max-w-xs mx-auto md:mx-0 leading-relaxed">
                Pružamo najbolju njegu za vašeg četveronožnog prijatelja s puno ljubavi i pažnje.
              </p>
            </div>
            
            <div className="flex flex-col items-center md:items-start gap-4">
              <a href="#" className="flex items-center gap-3 hover:text-white transition-colors">
                <MapPin className="w-5 h-5 text-stone-500" />
                <span>Ilica 123, 10000 Zagreb</span>
              </a>
              <a href="tel:+385912345678" className="flex items-center gap-3 hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-stone-500" />
                <span>+385 91 234 5678</span>
              </a>
              <a href="mailto:info@psecisalon.hr" className="flex items-center gap-3 hover:text-white transition-colors">
                <Mail className="w-5 h-5 text-stone-500" />
                <span>info@psecisalon.hr</span>
              </a>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2 text-sm text-stone-500">
              <p>© {new Date().getFullYear()} Pseći Salon.</p>
              <p>Sva prava pridržana.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
