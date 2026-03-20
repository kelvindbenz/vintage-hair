import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Scissors, Star, Clock, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover opacity-40 scale-105"
            poster="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1920"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-hairdresser-cutting-hair-with-scissors-4351-large.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/40 to-dark"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent uppercase tracking-[0.5em] text-sm font-bold mb-6 block">Est. 2012</span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-tight">
              Precision <br />
              <span className="italic text-accent">Style</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Experience the pinnacle of luxury hair care. Our master stylists blend classic techniques with modern artistry to define your unique look.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/book" 
                className="px-10 py-4 bg-accent text-dark uppercase tracking-widest font-bold hover:bg-white transition-all w-full sm:w-auto"
              >
                Book Appointment
              </Link>
              <Link 
                to="/services" 
                className="px-10 py-4 border border-white/20 uppercase tracking-widest font-bold hover:bg-white/10 transition-all w-full sm:w-auto"
              >
                Our Services
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent mx-auto"></div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-24 bg-darker">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Scissors, title: "Master Stylists", desc: "Our team consists of award-winning professionals with decades of experience." },
            { icon: Star, title: "Premium Products", desc: "We use only the finest organic and luxury hair care brands for your treatment." },
            { icon: ShieldCheck, title: "Precision Care", desc: "Every cut and color is tailored specifically to your features and lifestyle." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center group"
            >
              <div className="w-16 h-16 rounded-full glass flex items-center justify-center mx-auto mb-6 group-hover:bg-accent group-hover:text-dark transition-all duration-500">
                <feature.icon size={28} />
              </div>
              <h3 className="text-2xl mb-4 uppercase tracking-widest">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1920" 
            alt="Salon Interior" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl mb-8">Ready for a Transformation?</h2>
          <p className="text-xl text-white/60 mb-12 font-light">
            Join our exclusive clientele and experience the difference of a truly professional touch.
          </p>
          <Link 
            to="/book" 
            className="inline-block px-12 py-5 bg-white text-dark uppercase tracking-widest font-black hover:bg-accent transition-all"
          >
            Secure Your Slot
          </Link>
        </div>
      </section>
    </div>
  );
}
