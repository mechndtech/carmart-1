"use client";
import React, { useState, useEffect, useRef } from 'react';
import {
  Navigation,
  ChevronRight,
  Star,
  MapPin,
  Clock,
  Phone,
  Car,
  Users,
  ShieldCheck,
  Menu,
  X,
  ArrowRight,
  User
} from 'lucide-react';

// --- Assets & Mock Data ---
const CARS = [
  {
    id: 1,
    name: "Mercedes-Benz AMG GT",
    price: "$145,000",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1000&auto=format&fit=crop", // Silver/Grey
    specs: ["4.0L V8", "523 HP", "0-60 in 3.7s"],
    badge: "Limited Edition"
  },
  {
    id: 2,
    name: "BMW M8 Competition",
    price: "$130,000",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1000&auto=format&fit=crop", // Black
    specs: ["4.4L V8", "617 HP", "M-Performance"],
    badge: "Trending"
  },
  {
    id: 3,
    name: "Audi R8 Coupe",
    price: "$190,000",
    image: "https://images.unsplash.com/photo-1603553329415-5914975fdc81?q=80&w=1000&auto=format&fit=crop", // Red
    specs: ["5.2L V10", "602 HP", "Quattro"],
    badge: "Pristine"
  }
];

const REVIEWS = [
  { id: 1, name: "Alexander Wright", rating: 5, text: "The purchase experience was as luxury as the car itself. Car Mart truly understands class." },
  { id: 2, name: "Sophia Martinez", rating: 5, text: "Found a BMW M4 in showroom condition. Their quality check process is unmatched." }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Available Cars', href: '#inventory' },
    { name: 'Customer Review', href: '#reviews' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/20">
            <Car className="text-black" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">CAR<span className="text-yellow-500">MART</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-bold text-white/80 hover:text-yellow-500 transition-colors uppercase tracking-widest">
              {link.name}
            </a>
          ))}
          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-bold text-sm transition-all shadow-lg shadow-red-600/30">
            LIST A CAR
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="md:hidden bg-black/95 absolute top-full left-0 w-full p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-lg font-bold text-white" onClick={() => setMobileMenu(false)}>
              {link.name}
            </a>
          ))}
          <button className="bg-red-600 text-white py-4 rounded-xl font-bold">LIST A CAR</button>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-zinc-950 flex items-center">
      {/* 3D Background Effect */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #D4AF37 0%, transparent 70%)',
          transform: `translateY(${scrollY * 0.2}px)`
        }}
      />

      {/* Decorative Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/5 whitespace-nowrap select-none">
        LUXURY PERFORMANCE
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <div className="inline-block px-4 py-1 bg-red-600 text-white text-xs font-bold rounded-full mb-6 tracking-widest animate-pulse">
            #1 LUXURY DEALER
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-6">
            DRIVE THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-600">
              EXTRAORDINARY
            </span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-md mb-8">
            Experience the pinnacle of automotive engineering with our curated selection of pre-owned luxury icons. Condition guaranteed, satisfaction delivered.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="group bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-full font-black flex items-center gap-2 transition-all transform hover:scale-105">
              EXPLORE CARS <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/20 hover:bg-white/5 text-white px-8 py-4 rounded-full font-black transition-all">
              ABOUT US
            </button>
          </div>
        </div>

        {/* Hero Car - 3D Effect */}
        <div className="relative flex justify-center items-center">
          <div
            className="relative z-20 w-full transform transition-transform duration-100 ease-out"
            style={{ transform: `translateY(${scrollY * -0.05}px) scale(${1 + scrollY * 0.0002}) rotate(${scrollY * 0.01}deg)` }}
          >
            <img
              src="https://www.pngplay.com/wp-content/uploads/13/Mercedes-Benz-AMG-GT-PNG-HD-Quality.png"
              alt="Luxury Car"
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(212,175,55,0.3)]"
            />
          </div>
          {/* Shadow behind car */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-10 bg-black/60 blur-2xl rounded-[100%] z-10"></div>
        </div>
      </div>
    </div>
  );
};

const CarCard = ({ car }: { car: any }) => {
  return (
    <div className="group relative pt-20 pb-10">
      {/* Background Box */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-black rounded-3xl border border-white/5 transition-all duration-500 group-hover:border-yellow-500/50"></div>

      {/* Floating Image (Pop out effect) */}
      <div className="relative h-40 flex justify-center items-center mb-8 -mt-20 transform transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-4">
        <img
          src={car.image}
          alt={car.name}
          className="w-4/5 h-auto object-contain drop-shadow-2xl rounded-xl group-hover:drop-shadow-[0_20px_20px_rgba(212,175,55,0.2)]"
        />
        {car.badge && (
          <span className="absolute top-0 right-10 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg">
            {car.badge}
          </span>
        )}
      </div>

      <div className="relative px-8 text-center">
        <h3 className="text-2xl font-black text-white mb-2">{car.name}</h3>
        <div className="flex justify-center gap-4 mb-6">
          {car.specs.map((spec: string) => (
            <span key={spec} className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{spec}</span>
          ))}
        </div>
        <div className="flex items-center justify-between mt-8 border-t border-white/5 pt-6">
          <div className="text-left">
            <span className="text-xs text-zinc-500 font-bold uppercase">Starting from</span>
            <p className="text-2xl font-black text-yellow-500">{car.price}</p>
          </div>
          <button className="bg-white text-black w-12 h-12 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <Car className="text-black" size={18} />
              </div>
              <span className="text-xl font-black tracking-tighter text-white">CAR<span className="text-yellow-500">MART</span></span>
            </div>
            <p className="text-zinc-500 max-w-sm mb-6 leading-relaxed">
              We provide the most exclusive collection of used luxury vehicles. Our mission is to match the perfect performance machine with the right owner.
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'Instagram'].map(social => (
                <div key={social} className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-current rounded-sm"></div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Visit Us</h4>
            <div className="space-y-4">
              <div className="flex gap-3 text-zinc-500">
                <MapPin className="text-yellow-500 shrink-0" size={18} />
                <span className="text-sm">123 Luxury Drive, Automotive District, CA 90210</span>
              </div>
              <div className="flex gap-3 text-zinc-500">
                <Phone className="text-yellow-500 shrink-0" size={18} />
                <span className="text-sm">+1 (800) LUX-CARS</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Timings</h4>
            <div className="space-y-4">
              <div className="flex gap-3 text-zinc-500">
                <Clock className="text-yellow-500 shrink-0" size={18} />
                <div className="text-sm">
                  <p>Mon - Fri: 9:00 AM - 8:00 PM</p>
                  <p>Sat - Sun: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-xs">© 2024 CAR MART LUXURY DEALERSHIP. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="text-zinc-600 hover:text-white text-xs transition-colors uppercase font-bold tracking-widest">Privacy Policy</a>
            <a href="#" className="text-zinc-600 hover:text-white text-xs transition-colors uppercase font-bold tracking-widest">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-black font-sans selection:bg-yellow-500 selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Stats Section */}
      <section className="relative z-10 -mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Cars Sold', value: '1.2k+', icon: <Car size={20} /> },
              { label: 'Happy Clients', value: '98%', icon: <Users size={20} /> },
              { label: 'Warranty Years', value: '2+', icon: <ShieldCheck size={20} /> },
              { label: 'Expert Staff', value: '45+', icon: <Users size={20} /> }
            ].map((stat, i) => (
              <div key={i} className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl text-center group hover:border-yellow-500/30 transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 text-yellow-500 mb-4 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <p className="text-3xl font-black text-white mb-1 tracking-tighter">{stat.value}</p>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Preview */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-600/20 blur-3xl rounded-full"></div>
            <img
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c340?q=80&w=800&auto=format&fit=crop"
              alt="Workshop"
              className="rounded-3xl shadow-2xl relative z-10 border border-white/10"
            />
            <div className="absolute -bottom-10 -right-10 bg-yellow-500 p-8 rounded-3xl z-20 shadow-xl hidden md:block">
              <p className="text-black font-black text-4xl mb-1 italic">LUXURY</p>
              <p className="text-black/70 font-bold text-xs uppercase tracking-widest">Since 1998</p>
            </div>
          </div>
          <div>
            <span className="text-yellow-500 font-black text-sm uppercase tracking-[0.3em] mb-4 block">Our Heritage</span>
            <h2 className="text-5xl font-black text-white leading-tight mb-8">
              WHERE PASSION MEETS <span className="text-red-600">PRECISION</span>.
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              At Car Mart, we don't just sell vehicles; we deliver dreams. Our workshop represents the pinnacle of luxury with a color theme of Gold, Red, and Black—reflecting the power and elegance of the machines we house.
            </p>
            <ul className="space-y-4 mb-10">
              {['150-Point Quality Inspection', 'Global Luxury Sourcing', 'Tailored Financing Plans'].map(item => (
                <li key={item} className="flex items-center gap-3 text-white font-bold">
                  <div className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center">
                    <ChevronRight size={14} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Inventory Section (The 3D Grid) */}
      <section id="inventory" className="py-32 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div>
              <span className="text-yellow-500 font-black text-sm uppercase tracking-[0.3em] mb-4 block">The Garage</span>
              <h2 className="text-5xl font-black text-white">AVAILABLE <span className="italic underline decoration-red-600 decoration-8 underline-offset-8">UNITS</span></h2>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 border border-white/10 rounded-full text-white text-xs font-bold hover:bg-white/5 transition-all">ALL TYPES</button>
              <button className="px-6 py-2 border border-yellow-500/30 bg-yellow-500/5 rounded-full text-yellow-500 text-xs font-bold">SPORT</button>
              <button className="px-6 py-2 border border-white/10 rounded-full text-white text-xs font-bold hover:bg-white/5 transition-all">SEDAN</button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-x-8 gap-y-24">
            {CARS.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="mt-24 text-center">
            <button className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-black hover:bg-white hover:text-black transition-all">
              VIEW FULL INVENTORY
            </button>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews" className="py-32 px-6 bg-black relative">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-yellow-500 font-black text-sm uppercase tracking-[0.3em] mb-4 block">Testimonials</span>
          <h2 className="text-5xl font-black text-white mb-16 underline decoration-red-600 decoration-8 underline-offset-8">WHAT OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">CLIENTS SAY</span></h2>

          <div className="grid md:grid-cols-2 gap-8">
            {REVIEWS.map(review => (
              <div key={review.id} className="bg-zinc-900 p-10 rounded-[2rem] text-left border border-white/5 relative group">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <Star className="text-white" fill="white" size={20} />
                </div>
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-xl text-white font-medium mb-8 leading-relaxed italic opacity-80 group-hover:opacity-100 transition-opacity">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 border border-white/10"></div>
                  <div>
                    <h4 className="text-white font-black">{review.name}</h4>
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-r from-yellow-600 to-yellow-800 p-12 md:p-24 text-center">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black text-black mb-8 leading-tight">
                READY TO DRIVE YOUR <br /> LUXURY DREAM?
              </h2>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <button className="bg-black text-white px-10 py-5 rounded-full font-black text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
                  BOOK A TEST DRIVE <ChevronRight />
                </button>
                <button className="bg-white text-black px-10 py-5 rounded-full font-black text-lg hover:bg-zinc-100 transition-colors">
                  CONTACT SALES
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
