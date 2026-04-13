import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { ensureGsapPlugins, gsap } from '../lib/gsap';
import videoTestimonial1 from '../../assets/testimonials/video-testimonial-1.mp4';
import videoTestimonial2 from '../../assets/testimonials/video-testimonial-2.mp4';

export function Testimonials() {
  const rootRef = useRef<HTMLElement | null>(null);

  const videoTestimonials = useMemo(
    () => [
      { src: videoTestimonial1, title: 'Video testimonial 1' },
      { src: videoTestimonial2, title: 'Video testimonial 2' },
    ],
    []
  );

  const reviewSummary = {
    rating: 5.0,
    totalReviews: 101,
    breakdown: [
      { stars: 5, percent: 100 },
      { stars: 4, percent: 0 },
      { stars: 3, percent: 0 },
      { stars: 2, percent: 0 },
      { stars: 1, percent: 0 },
    ],
  };

  const reviews: Array<{
    name: string;
    source: string;
    review: string;
    rating: number;
    avatarInitials?: string;
    avatarImage?: string;
  }> = [
    {
      name: 'H',
      source: 'Google review',
      review: 'Nice behaviour, best place to visit for root canal treatment',
      rating: 5,
      avatarInitials: 'H',
    },
    {
      name: 'K',
      source: 'Google review',
      review: 'I visited for the first time and I really liked the service and the atmosphere.',
      rating: 5,
      avatarInitials: 'K',
    },
    {
      name: 'Verified patient',
      source: 'Google review',
      review: 'Hygienic setup and great patient care.',
      rating: 5,
      avatarInitials: 'VP',
    }
  ];

  const handleVideoEnter = async (videoEl: HTMLVideoElement | null) => {
    if (!videoEl) return;
    try {
      await videoEl.play();
    } catch {
      // Autoplay can be blocked; hover play is best-effort.
    }
  };

  const handleVideoLeave = (videoEl: HTMLVideoElement | null) => {
    if (!videoEl) return;
    videoEl.pause();
    videoEl.currentTime = 0;
  };

  useLayoutEffect(() => {
    if (!rootRef.current) return;
    if (typeof window === 'undefined') return;

    ensureGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-gsap="summary"]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: '[data-gsap="summary"]', start: 'top 85%', once: true },
        }
      );

      gsap.fromTo(
        '[data-gsap="barFill"]',
        { width: '0%' },
        {
          width: (i, el) => (el instanceof HTMLElement ? el.dataset.targetWidth ?? '0%' : '0%'),
          duration: 0.9,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '[data-gsap="summary"]', start: 'top 85%', once: true },
        }
      );

      gsap.fromTo(
        '[data-gsap="card"]',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '[data-gsap="cards"]', start: 'top 85%', once: true },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef as unknown as React.RefObject<HTMLElement>} className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Reviews</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              What patients say about us
            </h3>
            <p className="text-slate-600 text-lg">
              Here are a few recent highlights from our Google reviews.
            </p>
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto mb-10">
          <div data-gsap="summary" className="bg-slate-50 border border-slate-200/70 rounded-3xl p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="flex items-center gap-5">
                <div className="text-5xl font-extrabold text-slate-900 leading-none">
                  {reviewSummary.rating.toFixed(1)}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-yellow-400 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <div className="text-sm text-slate-600">{reviewSummary.totalReviews} reviews</div>
                </div>
              </div>

              <div className="flex-1">
                <div className="space-y-2">
                  {reviewSummary.breakdown.map((row) => (
                    <div key={row.stars} className="flex items-center gap-3">
                      <div className="w-10 text-xs font-semibold text-slate-600">{row.stars}</div>
                      <div className="h-2.5 flex-1 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          data-gsap="barFill"
                          data-target-width={`${row.percent}%`}
                          className="h-full bg-yellow-400 rounded-full"
                          style={{ width: `${row.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mb-10">
          <div className="grid md:grid-cols-2 gap-8">
            {videoTestimonials.map((v) => (
              <div
                key={v.title}
                className="bg-slate-50 border border-slate-200/70 rounded-3xl p-4 sm:p-5"
              >
                <div className="relative overflow-hidden rounded-2xl bg-slate-900 aspect-video">
                  <video
                    className="absolute inset-0 w-full h-full object-contain"
                    src={v.src}
                    muted
                    playsInline
                    preload="metadata"
                    onMouseEnter={(e) => handleVideoEnter(e.currentTarget)}
                    onMouseLeave={(e) => handleVideoLeave(e.currentTarget)}
                  />
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
                  <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-slate-800">
                      Hover to play
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-gsap="cards" className="grid md:grid-cols-3 gap-8">
          {reviews.map((testimonial, index) => (
            <motion.div
              key={index}
              data-gsap="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 p-8 rounded-3xl relative hover:-translate-y-2 transition-transform duration-300"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-teal-100" />
              <div className="flex items-center gap-1 mb-6 text-yellow-400">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-8 italic relative z-10">
                "{testimonial.review}"
              </p>
              <div className="flex items-center gap-4">
                {testimonial.avatarImage ? (
                  <img
                    src={testimonial.avatarImage}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold">
                    {testimonial.avatarInitials ?? testimonial.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.source}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-50/50 -skew-x-12 translate-x-1/2 z-0"></div>
    </section>
  );
}
