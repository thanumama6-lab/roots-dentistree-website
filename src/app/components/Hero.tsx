import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Phone } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

import heroImg from '../../imports/2025-12-16-1.jpg';

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-br from-teal-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-teal-100 text-teal-800 text-sm font-semibold tracking-wide">
              Welcome to Roots Dentistree
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Your Smile, <br className="hidden md:block" />
              <span className="text-teal-600">Our Priority</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Advanced, gentle, and affordable dental care for your entire family. Experience a comfortable and hygienic environment where your dental health is in expert hands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex justify-center items-center gap-2 px-8 py-3.5 bg-teal-600 text-white text-lg font-medium rounded-full hover:bg-teal-700 transition-all shadow-lg hover:shadow-teal-500/30"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </a>
              <a
                href="tel:+919243898321"
                className="inline-flex justify-center items-center gap-2 px-8 py-3.5 bg-white text-teal-700 border-2 border-teal-100 text-lg font-medium rounded-full hover:bg-teal-50 transition-all"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-teal-100 overflow-hidden">
                    <ImageWithFallback
                      src={`https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&q=80&auto=format&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXRpZW50fGVufDF8fHx8MTcyMTEwNDExNnww`}
                      alt="Patient"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center text-yellow-500">
                  {'★★★★★'.split('').map((star, i) => <span key={i}>{star}</span>)}
                </div>
                <span className="font-medium text-slate-700">500+ Happy Patients</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] max-w-md mx-auto lg:max-w-none lg:aspect-auto lg:h-[650px] xl:h-[750px] w-full">
              <div className="absolute inset-0 bg-teal-600/10 mix-blend-multiply z-10"></div>
              <ImageWithFallback
                src={heroImg}
                alt="Professional Dentist"
                className="w-full h-full object-cover"
              />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Expert Care</h3>
                  <p className="text-sm text-slate-600">10+ Years Experience</p>
                </div>
              </motion.div>
            </div>
            
            {/* Background decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-teal-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 z-0"></div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-blue-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
