import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, UserCheck, HeartHandshake } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

import beforeAfterImg from '../../imports/2026-01-24.jpg';

export function WhyUsAndResults() {
  const reasons = [
    { icon: <UserCheck className="w-6 h-6 text-teal-600" />, title: 'Experienced Doctor', desc: 'Highly qualified professionals' },
    { icon: <Shield className="w-6 h-6 text-teal-600" />, title: 'Hygienic Clinic', desc: 'Strict sterilization protocols' },
    { icon: <Sparkles className="w-6 h-6 text-teal-600" />, title: 'Advanced Tech', desc: 'Latest dental equipment' },
    { icon: <HeartHandshake className="w-6 h-6 text-teal-600" />, title: 'Comfortable', desc: 'Pain-free, gentle care' },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Results Section */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Work</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Real patient results
            </h3>
            <p className="text-slate-600 text-lg">
              See the transformative power of our modern dental treatments.
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-[2rem] p-4 lg:p-8 shadow-xl"
            >
              <div className="grid md:grid-cols-2 gap-4 lg:gap-8 items-center">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] group">
                  <ImageWithFallback 
                    src={beforeAfterImg || "https://images.unsplash.com/photo-1679911522750-aeedd9c88550?w=800&q=80"}
                    alt="Before Treatment"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-slate-900/70 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-semibold">
                    Before
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] group">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1679911522750-aeedd9c88550?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWZvcmUlMjBhZnRlciUyMGRlbnRhbCUyMHRlZXRoJTIwcGVyZmVjdCUyMHNtaWxlfGVufDF8fHx8MTc3NjA5NzgzMXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="After Treatment"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-teal-600/90 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                    After
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Dedicated to delivering excellence in every smile
            </h3>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              We go beyond standard treatments. At Roots Dentistree, your comfort and safety are paramount. From strict sterilization protocols to advanced painless technologies, every detail is crafted for your peace of mind.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
              {reasons.map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              <div className="space-y-4 lg:space-y-6 mt-8 lg:mt-12">
                <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-lg">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=500&q=80" alt="Clinic Equipment" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 lg:space-y-6">
                <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-lg">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=500&q=80" alt="Happy Patient" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            {/* Decorative blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10"></div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
