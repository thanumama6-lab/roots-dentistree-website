import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, Send, Calendar } from 'lucide-react';

export function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const clinicAddress =
    'Dr. Pooja G. Seth | Roots Dentistree Dental Clinic, Suryansh Commercial, Ground Floor (G-01), 344/A, Mahalaxmi Nagar, Indore, Madhya Pradesh 452010';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicAddress)}`;

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    // Simulate API call for booking appointment
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Appointment request submitted:", data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const contactInfo = [
    { icon: <Phone className="w-6 h-6 text-teal-600" />, title: 'Call Us', detail: '+91 92438 98321' },
    { icon: <Mail className="w-6 h-6 text-teal-600" />, title: 'Email', detail: 'hello@rootsdentistree.com' },
    { icon: <MapPin className="w-6 h-6 text-teal-600" />, title: 'Location', detail: clinicAddress },
    { icon: <Clock className="w-6 h-6 text-teal-600" />, title: 'Working Hours', detail: 'Mon-Sun: 10 AM - 9 PM' },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-50 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Book an Appointment</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Get in touch with our team
            </h3>
            <p className="text-slate-600 text-lg">
              Ready to perfect your smile? Fill out the form below or call us directly. We look forward to meeting you.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          
          {/* Left: Contact Info */}
          <div className="lg:col-span-1 bg-teal-600 p-8 lg:p-10 text-white flex flex-col justify-between">
            <div>
              <h4 className="text-2xl font-bold mb-8">Contact Information</h4>
              <div className="space-y-8">
                {contactInfo.map((info, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm shrink-0">
                      {React.cloneElement(info.icon, { className: 'w-6 h-6 text-teal-100' })}
                    </div>
                    <div>
                      <h5 className="font-semibold text-teal-50 mb-1">{info.title}</h5>
                      <p className="text-teal-100">{info.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 lg:mt-0">
              {/* Map placeholder */}
              <div className="w-full h-48 bg-teal-800 rounded-xl overflow-hidden relative group">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
                {/* Simplified static map image for demo */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800')] bg-cover bg-center opacity-60"></div>
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-white text-teal-800 text-sm font-bold rounded-full shadow-lg hover:scale-105 transition-transform"
                  >
                    View on Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-2 p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center text-teal-600">
                <Calendar className="w-5 h-5" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900">Request a Callback</h4>
            </div>

            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-teal-50 border border-teal-200 text-teal-800 p-6 rounded-2xl flex flex-col items-center justify-center text-center min-h-[260px] md:min-h-[300px]"
              >
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-4 text-teal-600">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h5 className="text-xl font-bold mb-2">Request Sent Successfully!</h5>
                <p className="text-teal-700">Our team will call you back shortly to confirm your appointment.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                    <input
                      {...register("name", { required: true })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none text-slate-700"
                      placeholder="John Doe"
                    />
                    {errors.name && <span className="text-red-500 text-xs mt-1">Name is required</span>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                    <input
                      {...register("phone", { required: true })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none text-slate-700"
                      placeholder="+91 92438 98321"
                    />
                    {errors.phone && <span className="text-red-500 text-xs mt-1">Phone is required</span>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      {...register("email")}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none text-slate-700"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Service Required</label>
                    <select
                      {...register("service")}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none text-slate-700"
                    >
                      <option value="general">General Checkup</option>
                      <option value="cleaning">Teeth Cleaning</option>
                      <option value="cosmetic">Cosmetic Dentistry</option>
                      <option value="kids">Kids Dentistry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message (Optional)</label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none text-slate-700 resize-none"
                    placeholder="Tell us about your dental concerns..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-teal-700 transition-all focus:ring-4 focus:ring-teal-500/20 disabled:opacity-70"
                >
                  {isSubmitting ? 'Sending Request...' : 'Book Appointment'}
                  {!isSubmitting && <Send className="w-5 h-5" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
