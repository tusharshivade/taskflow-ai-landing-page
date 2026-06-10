import React from 'react';
import { ArrowRight, CheckCircle2, Star, PlayCircle, BarChart3, Users, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-slate-50 overflow-hidden">
      
      {/* Decorative clean background details */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-blue-100/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[20vw] h-[20vw] bg-purple-100/20 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6 sm:space-y-8">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs sm:text-sm font-semibold text-blue-700">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Task Management</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Manage Your Work <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Smarter with AI</span>
            </h1>

            {/* Short Description */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Boost productivity, organize tasks, and collaborate efficiently with TaskFlow AI. Experience the future of workflow coordination.
            </p>

            {/* Two Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#signup"
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200 text-center"
              >
                Get Started
              </a>
              <a
                href="#features"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition-all duration-200"
              >
                <PlayCircle className="w-5 h-5 text-slate-400" />
                <span>Learn More</span>
              </a>
            </div>

            {/* Trust Indicator / Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-y-3 gap-x-6 pt-6 border-t border-slate-200/60 text-xs text-slate-500">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span>Trusted by 5,000+ workspace managers</span>
            </div>

          </div>

          {/* Simple Dashboard Illustration Right */}
          <div className="lg:col-span-6 w-full max-w-lg mx-auto lg:max-w-none">
            <div className="relative p-4 sm:p-6 bg-white border border-slate-100 rounded-3xl shadow-xl shadow-slate-200/50">
              
              {/* Top Title & Fake Actions bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-slate-200" />
                  <div className="w-16 h-2.5 rounded-full bg-slate-200" />
                </div>
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                </div>
              </div>

              {/* Grid content representing dashboard widgets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                
                {/* Task Manager Card */}
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Tasks Queue</span>
                    <BarChart3 className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 p-2 bg-white rounded-lg border border-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-[10px] text-slate-700 font-medium truncate">Fix checkout CSS layout</span>
                    </div>
                    <div className="flex items-center space-x-2 p-2 bg-white rounded-lg border border-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-slate-300 flex-shrink-0" />
                      <span className="text-[10px] text-slate-700 font-medium truncate">Setup Postgres database</span>
                    </div>
                  </div>
                </div>

                {/* AI Suggestions Card */}
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-3 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-800">
                      <Sparkles className="w-4 h-4 text-purple-500" />
                      <span>AI Insights</span>
                    </div>
                    <p className="text-[9px] sm:text-[10px] text-slate-500 leading-normal">
                      Task "Setup Postgres database" was flagged high priority based on commit logs.
                    </p>
                  </div>
                  <button className="w-full py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[9px] font-bold transition-colors">
                    Apply Suggestion
                  </button>
                </div>

                {/* Team Workload Widget */}
                <div className="sm:col-span-2 p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Team Progress</span>
                    <span className="text-[10px] text-blue-600 font-bold">78% Complete</span>
                  </div>
                  
                  {/* Fake Progress Bar */}
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="w-[78%] h-full bg-blue-600 rounded-full" />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <div className="flex -space-x-2 overflow-hidden">
                      <div className="w-5 h-5 rounded-full bg-slate-300 border-2 border-slate-50 flex items-center justify-center text-[8px] text-slate-700 font-bold">A</div>
                      <div className="w-5 h-5 rounded-full bg-blue-200 border-2 border-slate-50 flex items-center justify-center text-[8px] text-blue-700 font-bold">K</div>
                      <div className="w-5 h-5 rounded-full bg-purple-200 border-2 border-slate-50 flex items-center justify-center text-[8px] text-purple-700 font-bold">M</div>
                    </div>
                    <span>3 members active</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
