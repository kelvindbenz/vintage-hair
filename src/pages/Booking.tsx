import { motion } from 'motion/react';
import { useState, FormEvent } from 'react';
import { Phone, Calendar, User, Mail, Scissors, MessageCircle } from 'lucide-react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Replace 'YOUR_FORMSPREE_ID' with your actual Formspree ID
      const response = await fetch('https://formspree.io/f/mgonqegn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        const data = await response.json();
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Failed to connect to the server. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  const services = [
    "Signature Haircut",
    "Blowout & Style",
    "Full Balayage",
    "Root Touch-up",
    "Keratin Treatment",
    "Beard Grooming",
    "Consultation"
  ];

  if (submitted) {
    return (
      <div className="pt-40 pb-24 flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-12 max-w-lg w-full text-center border-accent/30"
        >
          <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-8">
            <Calendar className="text-dark w-10 h-10" />
          </div>
          <h2 className="text-4xl mb-4">Request Received</h2>
          <p className="text-white/60 mb-8 leading-relaxed">
            Thank you for choosing Vantage. Our concierge will contact you shortly to confirm your appointment details.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="px-8 py-3 bg-accent text-dark uppercase tracking-widest font-bold hover:bg-white transition-all"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-accent uppercase tracking-[0.5em] text-sm font-bold mb-4 block">Reservation</span>
            <h1 className="text-5xl md:text-7xl mb-8">Book Your <br /><span className="italic text-accent">Experience</span></h1>
            <p className="text-white/60 mb-12 leading-relaxed text-lg">
              Secure your moment of transformation. Fill out the form or reach out directly via WhatsApp for immediate assistance.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-accent shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="uppercase tracking-widest text-sm font-bold mb-1">Direct Line</h4>
                  <p className="text-white/50">07088115755</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-accent shrink-0">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h4 className="uppercase tracking-widest text-sm font-bold mb-1">WhatsApp Concierge</h4>
                  <a 
                    href="https://wa.me/09131397313" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-accent hover:text-white transition-colors"
                  >
                    Click to start chat
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 md:p-12 border-white/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/50 text-red-500 text-sm">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input 
                      required
                      name="name"
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 py-3 pl-12 pr-4 focus:border-accent outline-none transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input 
                      required
                      name="email"
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 py-3 pl-12 pr-4 focus:border-accent outline-none transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input 
                      required
                      name="phone"
                      type="tel" 
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-white/5 border border-white/10 py-3 pl-12 pr-4 focus:border-accent outline-none transition-all"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Select Service</label>
                  <div className="relative">
                    <Scissors className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <select 
                      required
                      name="service"
                      className="w-full bg-white/5 border border-white/10 py-3 pl-12 pr-4 focus:border-accent outline-none transition-all appearance-none"
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                    >
                      <option value="" disabled className="bg-dark">Choose a service</option>
                      {services.map(s => <option key={s} value={s} className="bg-dark">{s}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Preferred Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input 
                      required
                      name="date"
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 py-3 pl-12 pr-4 focus:border-accent outline-none transition-all"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Preferred Time</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                    <input 
                      required
                      name="time"
                      type="time" 
                      className="w-full bg-white/5 border border-white/10 py-3 pl-12 pr-4 focus:border-accent outline-none transition-all"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Additional Notes</label>
                <textarea 
                  name="notes"
                  rows={4}
                  placeholder="Tell us about your hair goals..."
                  className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent outline-none transition-all resize-none"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className={`w-full py-5 bg-accent text-dark uppercase tracking-[0.2em] font-black hover:bg-white transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Processing...' : 'Confirm Appointment'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
