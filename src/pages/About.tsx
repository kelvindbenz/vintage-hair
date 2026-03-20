import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent uppercase tracking-[0.5em] text-sm font-bold mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-7xl mb-8 leading-tight">Crafting Excellence Since 2012</h1>
            <p className="text-white/60 mb-6 leading-relaxed text-lg">
              Vantage Hair Studio was born from a simple vision: to create a sanctuary where the art of grooming meets uncompromising luxury. 
            </p>
            <p className="text-white/60 mb-8 leading-relaxed">
              Founded by master stylist Julian Vance, our studio has become a landmark for those who value precision and style. We believe that a haircut is more than just a service—it's an expression of identity. Our team is dedicated to understanding your unique personality and translating it into a look that commands respect.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl text-accent mb-2">12+</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Years of Experience</p>
              </div>
              <div>
                <h4 className="text-4xl text-accent mb-2">15k+</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Happy Clients</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800" 
                alt="Founder" 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 glass p-8 hidden md:block">
              <p className="text-accent italic text-2xl mb-2">"Style is a way to say who you are without having to speak."</p>
              <p className="uppercase tracking-widest text-xs font-bold">— Julian Vance, Founder</p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { title: "Our Mission", desc: "To provide an unparalleled grooming experience that empowers our clients through style and confidence." },
            { title: "Our Vision", desc: "To be the global benchmark for luxury hair care and artistic innovation in the beauty industry." },
            { title: "Our Values", desc: "Precision, integrity, and a relentless pursuit of perfection in every service we provide." }
          ].map((item, i) => (
            <div key={i} className="glass p-10 border-white/5">
              <h3 className="text-2xl mb-4 uppercase tracking-widest text-accent">{item.title}</h3>
              <p className="text-white/50 leading-relaxed text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
