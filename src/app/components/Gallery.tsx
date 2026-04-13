import React from 'react';
import { motion } from 'motion/react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Local images from prompt attachments
import img1 from '../../imports/2025-12-16.jpg';
import img2 from '../../imports/unnamed.jpg';
import img3 from '../../imports/2025-12-29.jpg';
import img4 from '../../imports/2026-01-24.jpg';
import img5 from '../../imports/2026-01-24-1.jpg';
import img6 from '../../imports/2026-04-07.jpg';
import img7 from '../../imports/2025-12-27.jpg';

export function Gallery() {
  // Using imported local images to fulfill the prompt's request
  const galleryImages = [
    { src: img1, alt: "Clinic Snapshot" },
    { src: img2, alt: "Dental Treatment" },
    { src: img3, alt: "Happy Patient" },
    { src: img4, alt: "Clinic Interior" },
    { src: img5, alt: "Doctor with Patient" },
    { src: img6, alt: "Modern Equipment" },
    { src: img7, alt: "Smile Result" },
    { src: "https://images.unsplash.com/photo-1629168932235-3e2e585bc77e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMHBlcmZlY3QlMjBzbWlsZSUyMGNsZWFufGVufDF8fHx8MTc3NjA5NzgzMXww&ixlib=rb-4.1.0&q=80&w=1080", alt: "Happy Family Smile" },
  ];

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Gallery</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              A glimpse into our clinic
            </h3>
            <p className="text-slate-600 text-lg">
              Experience the friendly environment and modern facilities waiting for you at Roots Dentistree.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <ResponsiveMasonry columnsCountBreakPoints={{ 350: 2, 750: 3, 900: 4 }}>
            <Masonry gutter="16px">
              {galleryImages.map((image, i) => (
                <div key={i} className="rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer relative bg-white">
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto block transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-teal-900/0 group-hover:bg-teal-900/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-75 group-hover:scale-100">
                      <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        </motion.div>
      </div>
    </section>
  );
}
