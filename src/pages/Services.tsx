import { motion } from 'motion/react';
import { Scissors, Palette, Sparkles, UserCheck } from 'lucide-react';

const services = [
  {
    category: "Haircuts & Styling",
    icon: Scissors,
    items: [
      { name: "Signature Haircut", price: "$85+", desc: "Consultation, precision cut, wash, and style." },
      { name: "Blowout & Style", price: "$55+", desc: "Professional wash and voluminous blowout." },
      { name: "Beard Trim & Shape", price: "$35+", desc: "Precision grooming for the modern gentleman." },
      { name: "Event Styling", price: "$120+", desc: "Updos and specialized styling for your big day." }
    ]
  },
  {
    category: "Color Artistry",
    icon: Palette,
    items: [
      { name: "Full Balayage", price: "$250+", desc: "Hand-painted natural highlights for depth." },
      { name: "Root Touch-up", price: "$95+", desc: "Seamless gray coverage and root maintenance." },
      { name: "Creative Color", price: "$180+", desc: "Bold, vibrant tones tailored to your style." },
      { name: "Gloss & Tone", price: "$65+", desc: "Refresh your color and add brilliant shine." }
    ]
  },
  {
    category: "Luxury Treatments",
    icon: Sparkles,
    items: [
      { name: "Keratin Treatment", price: "$300+", desc: "Smooth, frizz-free hair for up to 4 months." },
      { name: "Deep Conditioning", price: "$45+", desc: "Intense hydration for damaged or dry hair." },
      { name: "Scalp Detox", price: "$60+", desc: "Exfoliating treatment for healthy hair growth." },
      { name: "Olaplex Bond Repair", price: "$50+", desc: "Strengthen and repair broken hair bonds." }
    ]
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-accent uppercase tracking-[0.5em] text-sm font-bold mb-4 block">Menu</span>
          <h1 className="text-5xl md:text-7xl mb-6">Our Services</h1>
          <p className="text-white/50 max-w-2xl mx-auto font-light">
            We offer a comprehensive range of premium hair services designed to make you look and feel your absolute best.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {services.map((group, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-none border-white/5"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <group.icon size={24} />
                </div>
                <h2 className="text-2xl uppercase tracking-widest">{group.category}</h2>
              </div>

              <div className="space-y-8">
                {group.items.map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-lg font-medium group-hover:text-accent transition-colors">{item.name}</h3>
                      <span className="text-accent font-mono text-sm">{item.price}</span>
                    </div>
                    <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 glass p-12 text-center border-accent/20">
          <h2 className="text-3xl mb-6 italic">Looking for something bespoke?</h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            We offer complimentary consultations for all services. Let's discuss your vision and create a plan that works for you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-accent text-dark uppercase tracking-widest font-bold hover:bg-white transition-all">
              Book Consultation
            </button>
            <a 
              href="https://wa.me/09131397313" 
              target="_blank" 
              rel="noreferrer"
              className="px-8 py-4 border border-white/20 uppercase tracking-widest font-bold hover:bg-white/10 transition-all"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
