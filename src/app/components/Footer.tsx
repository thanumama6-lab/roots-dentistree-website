import React from 'react';
import logo from '../../assets/roots-dentistree-logo.png';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="shrink-0 overflow-hidden rounded-md bg-transparent h-12 w-40 sm:h-14 sm:w-56 md:w-64">
                <img
                  src={logo}
                  alt="Roots Dentistree"
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
            </a>
            <p className="text-slate-400 leading-relaxed mb-6">
              Advanced, gentle, and affordable dental care for your entire family. Your smile is our priority.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholders */}
              {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors text-white">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-current rounded-[2px]"></div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="hover:text-teal-400 transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Our Services</h4>
            <ul className="space-y-3">
              {['General Dentistry', 'Cosmetic Dentistry', 'Teeth Cleaning', 'Smile Makeover', 'Kids Dentistry'].map((link) => (
                <li key={link}>
                  <a href="#services" className="hover:text-teal-400 transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Working Hours</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Monday - Friday</span>
                <span className="text-white">9:00 - 19:00</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Saturday</span>
                <span className="text-white">9:00 - 14:00</span>
              </li>
              <li className="flex justify-between pb-2 text-rose-400">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 text-center md:flex md:justify-between md:text-left text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Roots Dentistree. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
