import React from 'react';
import { BrainCircuit, Users, ShieldAlert, CheckCircle, Database } from 'lucide-react';

export default function Features() {
  const featuresList = [
    {
      title: 'AI Task Management',
      description: 'TaskFlow AI parses user chat messages and issue commits to prioritize and automate your task boards automatically.',
      icon: BrainCircuit,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      title: 'Team Collaboration',
      description: 'Synchronize team logs across projects. Get contextual updates and comments without manual check-ins.',
      icon: Users,
      color: 'text-purple-600 bg-purple-50 border-purple-100',
    },
    {
      title: 'Secure Cloud Storage',
      description: 'Enterprise-grade file encryption and SOC2 storage compliance. Your workspace databases remain secure and isolated.',
      icon: Database,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
  ];

  return (
    <section id="features" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-600 uppercase">
            Platform Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Work more efficiently with automated features
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-normal leading-relaxed">
            Organize work item tracking, foster instant collaboration, and leverage security in one platform.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuresList.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Icon Panel */}
                  <div className={`p-3.5 w-max rounded-2xl border ${feature.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  {/* Title & description */}
                  <div className="space-y-3">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-normal">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Footer simple action info */}
                <div className="pt-2 flex items-center space-x-2 text-xs font-semibold text-blue-600">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span>Available on all tiers</span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
