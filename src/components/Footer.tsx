import React from 'react';
import { Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const socialIconMap = {
  Instagram,
  Facebook,
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-Text text-Background py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-Primary flex items-center justify-center text-white font-bold text-lg">
                {siteContent.header.logo}
              </div>
              <span className="text-2xl font-bold text-Background">
                {siteContent.header.restaurantName}
              </span>
            </div>
            <p className="text-Background/80 leading-relaxed">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-Background">Contact</h3>
            <div className="space-y-3">
              <a
                href={`tel:${siteContent.footer.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-Background/80 hover:text-Accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{siteContent.footer.phone}</span>
              </a>
              <a
                href={`mailto:${siteContent.footer.email}`}
                className="flex items-center gap-2 text-Background/80 hover:text-Accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{siteContent.footer.email}</span>
              </a>
              <div className="flex items-start gap-2 text-Background/80">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-sm leading-relaxed">{siteContent.footer.hours}</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-Background">Follow Us</h3>
            <div className="flex gap-4">
              {siteContent.footer.social.map((social) => {
                const Icon = socialIconMap[social.icon as keyof typeof socialIconMap];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-Background/10 hover:bg-Accent rounded-full flex items-center justify-center transition-all hover:scale-110"
                    aria-label={social.platform}
                  >
                    <Icon className="w-5 h-5 text-Background" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-Background/20 pt-8 text-center">
          <p className="text-Background/60 text-sm">
            {siteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
