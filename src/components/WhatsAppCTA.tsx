import React from 'react';
import { MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const WhatsAppCTA: React.FC = () => {
  const whatsappUrl = `https://wa.me/${siteContent.whatsapp.phoneNumber.replace(/[^0-9]/g, '')}`;

  return (
    <section id="reserve" className="py-16 md:py-24 bg-Surface">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-br from-Primary to-Accent rounded-3xl p-8 md:p-12 shadow-2xl text-center text-white relative overflow-hidden">
          {/* Decorative Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-8 h-8" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {siteContent.whatsapp.title}
            </h2>

            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              {siteContent.whatsapp.description}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-Primary px-8 py-4 rounded-full text-lg font-medium shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-200"
            >
              {siteContent.whatsapp.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
