import React from 'react';
import { MapPin, Clock, Car } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const LocationHours: React.FC = () => {
  return (
    <section id="location" className="py-16 md:py-24 bg-Background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-Primary mb-4">
            {siteContent.location.title}
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-xl h-[400px] lg:h-[500px]">
            <iframe
              src={siteContent.location.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Tasty Chennai Location"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Address */}
            <div className="bg-Surface rounded-2xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-Primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-Primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-Text mb-2">Address</h3>
                  <p className="text-Text-muted leading-relaxed">
                    {siteContent.location.address.line1}<br />
                    {siteContent.location.address.line2}<br />
                    {siteContent.location.address.line3}<br />
                    {siteContent.location.address.city}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-Surface rounded-2xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-Primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-Primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-Text mb-3">Opening Hours</h3>
                  <div className="space-y-2">
                    {siteContent.location.hours.map((schedule, index) => (
                      <div key={index} className="flex justify-between text-Text-muted">
                        <span className="font-medium">{schedule.day}</span>
                        <span>{schedule.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Parking */}
            <div className="bg-Surface rounded-2xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-Primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Car className="w-6 h-6 text-Primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-Text mb-2">Parking</h3>
                  <p className="text-Text-muted">
                    {siteContent.location.parking}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
