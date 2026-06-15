import React from 'react';
import { UtensilsCrossed, ShoppingBag, Bike } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  UtensilsCrossed,
  ShoppingBag,
  Bike,
};

export const HowToOrder: React.FC = () => {
  return (
    <section id="order" className="py-16 md:py-24 bg-Surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-Primary mb-4">
            {siteContent.howToOrder.title}
          </h2>
          <p className="text-lg md:text-xl text-Text-muted max-w-2xl mx-auto">
            {siteContent.howToOrder.subtitle}
          </p>
        </div>

        {/* Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {siteContent.howToOrder.methods.map((method, index) => {
            const Icon = iconMap[method.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="bg-Background rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center"
              >
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-6 bg-Primary/10 rounded-full flex items-center justify-center">
                  <Icon className="w-8 h-8 text-Primary" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-Text mb-4">
                  {method.title}
                </h3>

                {/* Description */}
                <p className="text-Text-muted leading-relaxed mb-6">
                  {method.description}
                </p>

                {/* CTA */}
                <a
                  href={method.href}
                  className="inline-block text-Primary font-medium hover:text-Accent transition-colors duration-200 underline decoration-2 underline-offset-4"
                >
                  {method.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
