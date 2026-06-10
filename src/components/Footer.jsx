import React from 'react';
import { CheckSquare } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-white border-t border-slate-100 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          
          {/* Logo / Company Name */}
          <div className="flex items-center space-x-2">
            <div className="p-1 bg-blue-600 rounded text-white">
              <CheckSquare className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-slate-900">
              TaskFlow <span className="text-blue-600">AI</span>
            </span>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors duration-150"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Copyright Text */}
          <div className="text-xs text-slate-400 text-center md:text-right">
            &copy; {currentYear} TaskFlow AI Inc. All rights reserved.
          </div>

        </div>
      </div>
    </footer>
  );
}
