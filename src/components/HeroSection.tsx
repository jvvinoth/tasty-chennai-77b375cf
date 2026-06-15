import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
          }
        });
      },
      { threshold: 0.1 }
    );

    const children = contentRef.current?.children;
    if (children) {
      Array.from(children).forEach((child) => observer.observe(child));
    }

    return () => observer.disconnect();
  }, []);

  const handleCTAClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={siteContent.hero.backgroundImage}
          alt="Delicious South Indian cuisine"
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(62,39,35,0.85)] via-[rgba(62,39,35,0.5)] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="grid md:grid-cols-2 items-center gap-8">
          <div ref={contentRef} className="space-y-6">
            {/* Badge */}
            <div
              className="inline-block bg-Accent/20 text-Accent px-4 py-2 rounded-full text-sm font-medium opacity-0"
              style={{ animationDelay: '0.2s' }}
            >
              {siteContent.hero.badge}
            </div>

            {/* Headline */}
            <h1
              className="text-5xl md:text-7xl font-bold text-white leading-tight opacity-0"
              style={{ animationDelay: '0.4s' }}
            >
              {siteContent.hero.headline}
            </h1>

            {/* Subtext */}
            <p
              className="text-xl md:text-2xl text-white/90 max-w-xl leading-relaxed opacity-0"
              style={{ animationDelay: '0.6s' }}
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTAs */}
            <div
              className="flex gap-4 flex-wrap opacity-0"
              style={{ animationDelay: '0.8s' }}
            >
              <button
                onClick={() => handleCTAClick('#menu')}
                className="bg-Accent text-white px-8 py-4 rounded-full text-lg font-medium shadow-xl hover:bg-Accent/90 hover:scale-105 transition-all duration-200"
              >
                {siteContent.hero.primaryCTA}
              </button>
              <button
                onClick={() => handleCTAClick('#order')}
                className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 transition-all duration-200"
              >
                {siteContent.hero.secondaryCTA}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
