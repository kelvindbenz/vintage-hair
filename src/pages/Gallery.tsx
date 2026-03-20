import { motion } from 'motion/react';
import { useState } from 'react';

const images = [
  { url: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800", title: "Signature Cut", category: "Styling" },
  { url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800", title: "Platinum Blonde", category: "Color" },
  { url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800", title: "Luxury Interior", category: "Studio" },
  { url: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800", title: "Beard Grooming", category: "Grooming" },
  { url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800", title: "Master Artistry", category: "Styling" },
  { url: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800", title: "Vibrant Tones", category: "Color" },
  { url: "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&q=80&w=800", title: "Classic Fade", category: "Grooming" },
  { url: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800", title: "The Experience", category: "Studio" }
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Styling', 'Color', 'Grooming', 'Studio'];

  const filteredImages = filter === 'All' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-accent uppercase tracking-[0.5em] text-sm font-bold mb-4 block">Visuals</span>
          <h1 className="text-5xl md:text-7xl mb-6">Our Gallery</h1>
          
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 text-xs uppercase tracking-widest border transition-all ${
                  filter === cat 
                    ? 'bg-accent border-accent text-dark' 
                    : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((img, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              key={img.url}
              className="relative group aspect-[3/4] overflow-hidden bg-darker"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <span className="text-accent text-xs uppercase tracking-widest mb-1">{img.category}</span>
                <h3 className="text-xl uppercase tracking-wider">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
