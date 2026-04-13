import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Clock, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Using local file path since they are provided as regular attachments in the prompt
import clinicImg from '../../imports/unnamed.jpg'; 

export function About() {
  const highlights = [
    { icon: <Award className="w-6 h-6 text-teal-600" />, title: 'Experienced Doctor', desc: 'Expertise you can trust for your whole family.' },
    { icon: <CheckCircle2 className="w-6 h-6 text-teal-600" />, title: 'Modern Equipment', desc: 'State-of-the-art technology for precise treatments.' },
    { icon: <Heart className="w-6 h-6 text-teal-600" />, title: 'Patient-Friendly', desc: 'Comfortable, pain-free, and hygienic care.' },
    { icon: <Clock className="w-6 h-6 text-teal-600" />, title: 'Convenient Timing', desc: 'Flexible appointments fitting your schedule.' },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-xl aspect-square lg:aspect-[4/3]">
              {/* Fallback using Unsplash if local image fails, but we try the local image first */}
              <ImageWithFallback
                src={clinicImg || "https://images.unsplash.com/photo-1704455306251-b4634215d98f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWMlMjBpbnRlcmlvciUyMGJyaWdodHxlbnwxfHx8fDE3NzYwOTc4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"}
                alt="Modern Clinic Interior"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 lg:-right-8 bg-teal-600 text-white p-6 rounded-2xl shadow-xl max-w-[200px]">
              <div className="text-4xl font-bold mb-1">10+</div>
              <div className="text-sm font-medium text-teal-100">Years of delivering perfect smiles</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">About Roots Dentistree</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              A commitment to your dental wellness & brilliant smile
            </h3>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              At Roots Dentistree, we believe that a healthy smile is the foundation of overall well-being. Our clinic is designed to provide a calming, hygienic environment where you and your family can receive the highest standard of dental care without the anxiety.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="shrink-0 mt-1 w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#services" className="text-teal-600 font-semibold hover:text-teal-700 flex items-center gap-2 group">
                Explore Our Services
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
