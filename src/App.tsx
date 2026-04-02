/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  Home, 
  Utensils, 
  ShieldCheck, 
  Leaf, 
  ChevronDown, 
  Instagram, 
  Facebook,
  Clock,
  Users,
  Zap,
  Quote,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WHATSAPP_URL = "https://wa.me/919876543210?text=Hi,%20I%20want%20to%20join%20Alif%20Therapy%20program";

const Section = ({ children, className = "", id = "" }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-20 px-6 md:py-32 md:px-12 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

const Button = ({ children, onClick, className = "", primary = true }: { children: React.ReactNode, onClick?: () => void, className?: string, primary?: boolean }) => (
  <button 
    onClick={onClick || (() => window.open(WHATSAPP_URL, '_blank'))}
    className={`px-10 py-5 rounded-full font-sans font-medium transition-all active:scale-95 flex items-center justify-center gap-3 tracking-wide ${
      primary 
        ? "bg-brand-green text-white hover:bg-green-800 shadow-xl shadow-green-900/10" 
        : "bg-transparent text-brand-dark border border-gray-200 hover:bg-gray-50"
    } ${className}`}
  >
    {children}
  </button>
);

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white p-10 rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500 ${className}`}>
    {children}
  </div>
);

const Testimonial = ({ name, result, text }: { name: string, result: string, text: string }) => (
  <div className="group">
    <div className="bg-[#F8F8F6] p-10 rounded-[2.5rem] border border-transparent group-hover:border-brand-green/20 transition-all duration-500">
      <Quote className="text-brand-green/20 mb-6" size={40} />
      <p className="text-xl font-serif italic text-brand-dark/80 leading-relaxed mb-8">"{text}"</p>
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-white border border-gray-100 flex items-center justify-center font-serif text-xl text-brand-green shadow-sm">
          {name[0]}
        </div>
        <div>
          <h4 className="font-serif text-lg font-medium">{name}</h4>
          <p className="text-sm text-brand-green font-medium tracking-widest uppercase">{result}</p>
        </div>
      </div>
    </div>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex justify-between items-center text-left group"
      >
        <span className="font-serif text-2xl group-hover:text-brand-green transition-colors">{question}</span>
        <div className={`w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-brand-green border-brand-green text-white rotate-180' : 'group-hover:border-brand-green'}`}>
          <ChevronDown size={18} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-lg text-gray-500 leading-relaxed max-w-2xl">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [timeLeft, setTimeLeft] = useState(3600);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen selection:bg-brand-green selection:text-white">
      {/* Premium Navbar */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-500 bg-white/70 backdrop-blur-xl border-b border-gray-100/50">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-green rounded-2xl flex items-center justify-center text-white font-serif text-2xl italic shadow-lg shadow-green-900/20">A</div>
            <span className="font-serif text-2xl font-medium tracking-tight">Alif Therapy</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a href="#benefits" className="text-sm font-medium text-gray-500 hover:text-brand-green transition-colors">Philosophy</a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-500 hover:text-brand-green transition-colors">Method</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-500 hover:text-brand-green transition-colors">Results</a>
            <Button className="py-3 px-8 text-sm">Join the Batch</Button>
          </div>
        </div>
      </nav>

      {/* Split Hero Section */}
      <Section className="pt-40 md:pt-56" id="hero">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="h-[1px] w-12 bg-brand-green"></div>
              <span className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-green">The Boutique Transformation</span>
            </div>
            <h1 className="text-6xl md:text-[5.5rem] leading-[0.95] mb-10 tracking-tight">
              Reclaim Your <br /> 
              <span className="italic font-light">Natural</span> Self.
            </h1>
            <p className="text-xl text-gray-500 mb-12 max-w-lg leading-relaxed font-light">
              Lose <span className="text-brand-dark font-medium">6–15kg in 30 days</span> with a system that respects your body. No gym, no chemicals—just pure, home-based health.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <Button className="w-full sm:w-auto text-lg group">
                <MessageCircle size={20} />
                Connect on WhatsApp
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${i+10}`} className="w-10 h-10 rounded-full border-2 border-white" alt="user" />
                  ))}
                </div>
                <p className="text-sm font-medium text-gray-400">Join <span className="text-brand-dark">1k+</span> others</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl shadow-green-900/10">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover" 
                alt="Wellness"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] shadow-2xl border border-gray-50 max-w-[240px]">
              <Sparkles className="text-brand-green mb-4" size={32} />
              <p className="font-serif text-xl leading-snug">"The most elegant way to lose weight I've ever experienced."</p>
              <p className="mt-4 text-xs font-bold tracking-widest uppercase text-gray-400">— Sarah J.</p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Bento Grid Benefits */}
      <Section className="bg-[#F8F8F6] rounded-[4rem] my-20" id="benefits">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl mb-6">Our Philosophy</h2>
          <p className="text-xl text-gray-500 font-light">Weight loss is not a battle; it's a return to balance.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <Card className="md:col-span-8 flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1">
              <div className="w-14 h-14 bg-brand-soft-green rounded-2xl flex items-center justify-center mb-8">
                <Home className="text-brand-green" size={28} />
              </div>
              <h3 className="text-3xl mb-4">The Sanctuary of Home</h3>
              <p className="text-gray-500 text-lg leading-relaxed">No intimidating gyms. Your transformation happens in the space where you feel most comfortable.</p>
            </div>
            <div className="flex-1 h-64 w-full rounded-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1518605336324-48055906f24b?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Home" referrerPolicy="no-referrer" />
            </div>
          </Card>
          <Card className="md:col-span-4 bg-brand-green text-white border-0">
            <Utensils size={32} className="mb-8 opacity-50" />
            <h3 className="text-3xl mb-4">Pure Nutrition</h3>
            <p className="text-white/70 text-lg leading-relaxed">No synthetic powders. We use the wisdom of home-cooked meals to heal your metabolism.</p>
          </Card>
          <Card className="md:col-span-4">
            <ShieldCheck size={32} className="mb-8 text-brand-green" />
            <h3 className="text-3xl mb-4">Hormonal Harmony</h3>
            <p className="text-gray-500 text-lg leading-relaxed">Specialized care for PCOD and Thyroid, focusing on long-term health over quick fixes.</p>
          </Card>
          <Card className="md:col-span-8 flex flex-col md:flex-row-reverse gap-10 items-center">
            <div className="flex-1">
              <Leaf className="text-brand-green mb-8" size={32} />
              <h3 className="text-3xl mb-4">100% Natural</h3>
              <p className="text-gray-500 text-lg leading-relaxed">A chemical-free journey that respects your body's innate intelligence and rhythm.</p>
            </div>
            <div className="flex-1 h-64 w-full rounded-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Nature" referrerPolicy="no-referrer" />
            </div>
          </Card>
        </div>
      </Section>

      {/* The Method (How it Works) */}
      <Section id="how-it-works">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl mb-6">The Alif Method</h2>
            <p className="text-xl text-gray-500 font-light">A 33-day journey of transformation.</p>
          </div>
          <div className="space-y-32">
            {[
              { 
                title: "The Connection", 
                desc: "Join our curated WhatsApp circle. This is where your mentorship begins and your community awaits.",
                img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
              },
              { 
                title: "The Blueprint", 
                desc: "Receive your bespoke nutrition plan, crafted specifically for your body type and home environment.",
                img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800"
              },
              { 
                title: "The Vigilance", 
                desc: "Daily monitoring and real-time adjustments. We are with you every step, every meal, every day.",
                img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800"
              }
            ].map((step, i) => (
              <div key={i} className={`flex flex-col md:flex-row gap-20 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <span className="text-6xl font-serif italic text-brand-green/10 mb-6 block">0{i+1}</span>
                  <h3 className="text-4xl mb-6">{step.title}</h3>
                  <p className="text-xl text-gray-500 leading-relaxed font-light">{step.desc}</p>
                </div>
                <div className="flex-1 w-full">
                  <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                    <img src={step.img} className="w-full h-full object-cover" alt={step.title} referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Elegant Testimonials */}
      <Section className="bg-[#0F172A] text-white rounded-[4rem] my-20" id="testimonials">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl mb-6">Stories of Change</h2>
          <p className="text-xl text-white/50 font-light">Real results from our boutique community.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <Testimonial 
            name="Elena R." 
            result="Lost 9kg in 30 Days" 
            text="I've tried every high-end program in the city. Alif Therapy is the only one that felt like it was actually made for me."
          />
          <Testimonial 
            name="Marcus V." 
            result="Lost 14kg in 33 Days" 
            text="The precision of the monitoring is what sets them apart. It's like having a world-class health coach in your pocket."
          />
          <Testimonial 
            name="Sonia K." 
            result="Metabolism Restored" 
            text="Finally, a program that doesn't ask me to starve. I'm eating better than ever and the weight is just melting away."
          />
        </div>
      </Section>

      {/* Scarcity & Urgency */}
      <Section className="text-center" id="urgency">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-full text-xs font-bold tracking-[0.2em] uppercase mb-10">
            <Clock size={14} />
            Limited Availability
          </div>
          <h2 className="text-5xl mb-8">Exclusive Batch Access</h2>
          <p className="text-xl text-gray-500 mb-12 font-light leading-relaxed">
            To maintain our boutique level of care, we only accept <span className="text-brand-dark font-medium">50 clients</span> per month. The April batch is almost full.
          </p>
          <div className="flex justify-center gap-10 mb-16">
            <div>
              <p className="text-5xl font-serif italic text-brand-green mb-2">{formatTime(timeLeft)}</p>
              <p className="text-xs font-bold tracking-widest uppercase text-gray-400">Time Remaining</p>
            </div>
            <div className="w-[1px] h-16 bg-gray-100"></div>
            <div>
              <p className="text-5xl font-serif italic text-brand-green mb-2">04</p>
              <p className="text-xs font-bold tracking-widest uppercase text-gray-400">Slots Remaining</p>
            </div>
          </div>
          <Button className="mx-auto px-16 py-6 text-xl">
            Secure Your Transformation
          </Button>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl mb-16 text-center">Curiosities</h2>
          <div className="divide-y divide-gray-100">
            <FAQItem 
              question="Is this a medical program?" 
              answer="We are a lifestyle and nutrition therapy program. We focus on natural healing through food and habit correction, which often leads to significant medical improvements." 
            />
            <FAQItem 
              question="What if I travel frequently?" 
              answer="Our method is designed for the modern professional. We teach you how to maintain your progress even when you're away from your own kitchen." 
            />
            <FAQItem 
              question="Is there a minimum age?" 
              answer="We work with adults of all ages. Our oldest client was 74 and achieved remarkable results. It's never too late to reclaim your health." 
            />
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-brand-green text-white text-center rounded-[4rem] mb-10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl mb-10">Begin Your <br /><span className="italic font-light">New Chapter</span></h2>
          <p className="text-xl mb-16 text-white/70 font-light leading-relaxed">
            The journey to your best self starts with a single conversation. Join our next batch and experience the Alif difference.
          </p>
          <button 
            onClick={() => window.open(WHATSAPP_URL, '_blank')}
            className="bg-white text-brand-green px-16 py-7 rounded-full font-sans font-medium text-xl shadow-2xl hover:bg-gray-100 transition-all active:scale-95 flex items-center gap-4 mx-auto"
          >
            <MessageCircle size={28} />
            Join on WhatsApp
          </button>
        </div>
      </Section>

      {/* Refined Footer */}
      <footer className="bg-white py-24 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center text-white font-serif text-xl italic">A</div>
              <span className="font-serif text-xl font-medium tracking-tight">Alif Therapy</span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed font-light">
              A boutique health transformation experience. We believe in the power of natural nutrition and the sanctuary of home.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-8">The Studio</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#hero" className="hover:text-brand-green transition-colors">Philosophy</a></li>
              <li><a href="#benefits" className="hover:text-brand-green transition-colors">The Method</a></li>
              <li><a href="#testimonials" className="hover:text-brand-green transition-colors">Success Stories</a></li>
              <li><a href="#faq" className="hover:text-brand-green transition-colors">Curiosities</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-8">Social</h4>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-brand-green transition-colors">
                <Instagram size={22} />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-green transition-colors">
                <Facebook size={22} />
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold tracking-widest uppercase text-gray-300">© 2026 Alif Therapy</p>
          <div className="flex gap-10 text-[10px] font-bold tracking-widest uppercase text-gray-300">
            <a href="#" className="hover:text-brand-green transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-green transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => window.open(WHATSAPP_URL, '_blank')}
        className="fixed bottom-24 right-6 md:bottom-10 md:right-10 w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center z-40 hover:bg-[#20ba59] transition-colors"
      >
        <MessageCircle size={32} fill="currentColor" />
      </motion.button>

      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-0 w-full p-4 bg-white/90 backdrop-blur-xl border-t border-gray-100 z-50">
        <Button className="w-full py-5 shadow-2xl shadow-green-900/20">
          <MessageCircle size={20} />
          Join on WhatsApp
        </Button>
      </div>
    </div>
  );
}
