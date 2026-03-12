// src/app/(public)/reservation/page.tsx

import ReservationForm from './ReservationForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Make a Reservation',
  description: 'Book a table at Sky Cafe Kebab Japan. Online reservation available.',
}

export default function ReservationPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-charcoal to-gray-800 py-16 text-center">
        <span className="text-saffron-400 font-body font-semibold text-sm uppercase tracking-widest">
          — Reserve Your Spot —
        </span>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-white mt-3">
          Make a Reservation
        </h1>
        <p className="text-gray-400 font-body mt-3 max-w-lg mx-auto">
          Book your table in advance and enjoy a seamless dining experience
        </p>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Info */}
            <div className="space-y-5">
              <div className="card p-6">
                <h3 className="font-display font-bold text-lg text-charcoal mb-4">Reservation Info</h3>
                <ul className="space-y-3 text-sm font-body text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta-500 mt-0.5">•</span>
                    Reservations available Tue–Sun
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta-500 mt-0.5">•</span>
                    Tables held for 15 minutes
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta-500 mt-0.5">•</span>
                    For parties of 10+, please call us
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta-500 mt-0.5">•</span>
                    Confirmation email sent within 1 hour
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta-500 mt-0.5">•</span>
                    Special requests welcomed
                  </li>
                </ul>
              </div>

              <div className="card p-6">
                <h3 className="font-semibold text-charcoal font-body mb-3">Opening Hours</h3>
                <div className="space-y-2 text-sm font-body">
                  {[
                    { day: 'Monday', hours: 'Closed', closed: true },
                    { day: 'Tue – Fri', hours: '11:00 – 22:00' },
                    { day: 'Sat – Sun', hours: '10:00 – 23:00' },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <span className="text-gray-500">{h.day}</span>
                      <span className={`font-medium ${h.closed ? 'text-red-500' : 'text-charcoal'}`}>
                        {h.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6 bg-terracotta-50 border border-terracotta-100">
                <p className="text-terracotta-700 font-body text-sm font-semibold mb-2">
                  📞 Prefer to call?
                </p>
                <a
                  href="tel:+813XXXXXXXX"
                  className="text-terracotta-500 font-display font-bold text-xl hover:underline"
                >
                  +81-3-XXXX-XXXX
                </a>
                <p className="text-terracotta-600 text-xs mt-1">We speak English, Japanese & Turkish</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <ReservationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}