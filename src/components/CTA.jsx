import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Decorative details */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-100/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-blue-600 border border-blue-500 text-center relative overflow-hidden shadow-xl shadow-blue-500/10">
          
          {/* Inner soft radial highlight */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08)_0%,transparent_60%)] pointer-events-none" />

          <div className="space-y-6 max-w-2xl mx-auto">
            
            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Ready to Increase Your Productivity?
            </h2>
            
            {/* Description Text */}
            <p className="text-sm sm:text-base text-blue-100 font-light leading-relaxed">
              Join thousands of users using TaskFlow AI to manage their daily work. Start your 14-day trial without entering any credit card.
            </p>

            {/* Button */}
            <div className="pt-4 flex justify-center">
              <a
                href="#signup"
                className="inline-flex items-center space-x-2 px-8 py-4 rounded-xl text-base font-semibold text-blue-600 bg-white hover:bg-slate-50 transition-all duration-200 shadow-md hover:-translate-y-0.5"
              >
                <span>Start Free Today</span>
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
