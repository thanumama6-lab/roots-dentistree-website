import React from 'react';
import { motion } from 'motion/react';
import { Stethoscope, Sparkles, Smile, Brush, Baby } from 'lucide-react';

export function Services() {
  const services = [
    {
      title: 'General Dentistry',
      desc: 'Comprehensive checkups, fillings, root canals, and extractions to keep your teeth healthy.',
      icon: <Stethoscope className="w-8 h-8" />,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Cosmetic Dentistry',
      desc: 'Veneers, teeth whitening, and alignment solutions to perfect your smile.',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'bg-teal-50 text-teal-600',
    },
    {
      title: 'Teeth Cleaning',
      desc: 'Professional scaling and polishing to prevent cavities and gum disease.',
      icon: <Brush className="w-8 h-8" />,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Smile Makeover',
      desc: 'A customized plan combining multiple treatments for a complete smile transformation.',
      icon: <Smile className="w-8 h-8" />,
      color: 'bg-rose-50 text-rose-600',
    },
    {
      title: 'Kids Dentistry',
      desc: 'Gentle, friendly, and fun dental care to make children love their visits.',
      icon: <Baby className="w-8 h-8" />,
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Comprehensive dental care <br className="hidden sm:block" />
              for your entire family
            </h3>
            <p className="text-slate-600 text-lg">
              From routine checkups to complete smile transformations, our clinic offers a wide range of services using the latest technology.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${service.color}`}>
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed mb-6">{service.desc}</p>
              <a href="#contact" className="inline-flex items-center text-sm font-semibold text-teal-600 hover:text-teal-700 group/link">
                Learn More
                <svg className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: services.length * 0.1 }}
            className="bg-teal-600 rounded-3xl p-8 shadow-lg text-white flex flex-col justify-center items-center text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629168932235-3e2e585bc77e?auto=format&fit=crop&q=80')] mix-blend-overlay opacity-20 bg-cover bg-center"></div>
            <div className="relative z-10">
              <h4 className="text-2xl font-bold mb-4">Need an emergency dentist?</h4>
              <p className="text-teal-50 mb-8">We provide prompt emergency dental care to relieve your pain immediately.</p>
              <a href="tel:+919243898321" className="inline-flex items-center gap-2 bg-white text-teal-700 px-6 py-3 rounded-full font-bold hover:bg-teal-50 transition-colors">
                Call Us Now
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
