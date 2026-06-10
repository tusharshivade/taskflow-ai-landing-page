import React, { useState } from 'react';
import { Mail, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setStatus('error');
      setErrorMessage('Please enter an email address.');
      return;
    }
    if (!emailRegex.test(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // Trigger fake loading
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1200);
  };

  return (
    <section id="signup" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background neon grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] glow-emerald opacity-10 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="p-8 sm:p-12 md:p-16 rounded-3xl glass border-white/10 relative overflow-hidden shadow-2xl">
          
          {/* Subtle glow border top accent */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-80" />

          {status !== 'success' ? (
            <div className="space-y-6 max-w-2xl mx-auto">
              
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Ready to automate your <br />
                <span className="text-gradient-purple">team's workflow?</span>
              </h2>
              
              <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
                Join over 2,400+ remote engineering and product teams using Levia AI to cut administrative overhead in half.
              </p>

              {/* Email Signup Form */}
              <form onSubmit={handleSubscribe} className="pt-4">
                <div className="flex flex-col sm:flex-row items-stretch gap-3 justify-center max-w-md mx-auto">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                      <Mail className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      placeholder="Enter your work email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === 'loading'}
                      className="w-full pl-11 pr-4 py-3.5 bg-zinc-950/80 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="px-6 py-3.5 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-700 rounded-xl text-sm font-semibold text-white transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-violet-950/20"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Invite...</span>
                      </>
                    ) : (
                      <>
                        <span>Get Started</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Validation Error Text */}
                {status === 'error' && (
                  <p className="text-xs text-red-400 mt-2 font-mono text-center">
                    {errorMessage}
                  </p>
                )}
              </form>
              
            </div>
          ) : (
            /* Success Feedback Layout */
            <div className="space-y-4 max-w-md mx-auto py-6 animate-float">
              <div className="flex items-center justify-center">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white">You're on the list!</h3>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                We've sent a temporary workspace invitation link to your email. Check your inbox to complete the 2-minute setup.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 text-xs font-mono text-violet-400 hover:text-violet-300 hover:underline focus:outline-none"
              >
                Sign up with another email
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
