import React from 'react';
import { Sparkles, QrCode, LineChart, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';

export default function BentoGrid() {
  return (
    <section className="py-20 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Headings */}
        <div className="mb-12 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#064E3B]/10 text-[#064E3B] border border-[#064E3B]/20 font-sans text-[11px] font-bold uppercase tracking-wider mb-4 animate-pulse">
            Platform Science
          </span>
          <h2 className="font-serif italic font-bold text-3xl md:text-4xl text-stone-900 leading-tight">
            Engineered for the Circular Economy
          </h2>
          <p className="font-sans text-sm text-stone-500 max-w-2xl mt-2 leading-relaxed">
            Premium tools designed to help reduce global waste, quantify environmental savings, and authenticate physical assets flawlessly.
          </p>
        </div>

        {/* Bento Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: AI Listing tool */}
          <div className="lg:col-span-2 bg-[#FCFAF7] rounded-[24px] p-8 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute top-0 right-0 w-44 h-44 bg-[#064E3B]/5 rounded-full filter blur-xl"></div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#064E3B]/10 text-[#064E3B] flex items-center justify-center mb-6 border border-[#064E3B]/20">
                <Sparkles className="w-5 h-5 fill-current animate-pulse" />
              </div>
              <h3 className="font-serif italic font-bold text-xl text-stone-900 mb-2">AI Product Listing Assistant</h3>
              <p className="font-sans text-sm text-stone-600 max-w-lg leading-relaxed">
                Appraise second-life articles instantly. Just type details, and Gemini analyzes material density, estimates carbon offsets, suggests optimal resale value ranges, and generates descriptions.
              </p>
            </div>

            {/* Simulated UI Mockup inside card */}
            <div className="mt-8 bg-[#FAF9F6] rounded-2xl p-4 border border-[#064E3B]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs shrink-0">
                  REF
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-stone-800 leading-none">Patagonia fleece...</h4>
                  <p className="text-[10px] text-stone-400 mt-1 leading-none font-sans">Condition appraisal: Good</p>
                </div>
              </div>

              {/* Progress Simulation */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#064E3B] animate-ping"></span>
                <span className="text-[10px] uppercase font-bold tracking-wider font-sans text-stone-500">
                  Calibrating CO2 Index
                </span>
                <CheckCircle className="w-4 h-4 text-[#064E3B] ml-1 shrink-0" />
              </div>
            </div>
          </div>

          {/* Card 2: Circular Digital Passport */}
          <div className="bg-[#FCFAF7] rounded-[24px] p-8 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-amber-500/5 rounded-full filter blur-xl"></div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-6 border border-amber-200">
                <QrCode className="w-5 h-5" />
              </div>
              <h3 className="font-serif italic font-bold text-xl text-stone-900 mb-2">Circular Digital Passport</h3>
              <p className="font-sans text-xs text-stone-600 leading-relaxed">
                Every verified premium listing records ownership chains, refurbishment history reports, carbon validation, and recycling compliance metrics securely.
              </p>
            </div>

            {/* Passport QR simulation */}
            <div className="mt-6 flex justify-center">
              <div className="w-28 h-36 bg-[#FAF9F6] rounded-2xl border border-[#064E3B]/20 p-3 flex flex-col items-center justify-center text-center">
                <QrCode className="w-12 h-12 text-[#064E3B] stroke-1" />
                <div className="h-1.5 w-16 bg-stone-200 rounded-full mt-3"></div>
                <div className="h-1.5 w-10 bg-emerald-200 rounded-full mt-1.5"></div>
              </div>
            </div>
          </div>

          {/* Card 3: Local drop-offs Exchange matching */}
          <div className="lg:col-span-2 bg-[#FCFAF7] rounded-[24px] p-8 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute top-0 left-0 w-36 h-36 bg-teal-500/5 rounded-full filter blur-xl"></div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-6 border border-teal-200">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif italic font-bold text-xl text-stone-900 mb-2">Local Exchange Network</h3>
              <p className="font-sans text-sm text-stone-600 max-w-lg leading-relaxed">
                Reduce shipping emissions completely. ReLoop integrates proximity filters, geolocated hubs, safe community handoff zones, and secure meeting points for real-world peer transfers.
              </p>
            </div>

            {/* Local meeting map represent */}
            <div className="mt-8 relative w-full h-32 bg-stone-100 rounded-2xl overflow-hidden border border-[#064E3B]/20">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEz3H9UMh6_gq3C9wvRUqnO2kIPvx1RHmc38FYyaJfR_Ixw2ikvO3vL8gr0TQ9aTXW53Nm4_LQ8X0EBeimGguwm6UsOge0XWveGaj9FFBxnU76tdNDXtJQuO5bH-QEOYjmAyup-BP3ifsaMUun2w5UxMk-rgikE4ol_dt4q4lYga_YseGDdmYraZlzgWt_TAl4JP8YrfImsdqIiIYxwL2bQxCulPa08i9jWmw1xZ8cum4Rsnj-nqu2jfjETNleys-nigADAzR3BA"
                className="w-full h-full object-cover opacity-60 filter grayscale"
                alt="Safe Exchange Map Mockup"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/60 to-transparent p-3 flex justify-between items-center text-white">
                <span className="text-[10px] font-sans font-semibold tracking-wide flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#10b981] fill-[#10b981]" />
                  Verified Handoff Hub: Green Lake Center, Seattle
                </span>
                <span className="text-[9px] bg-emerald-600/95 px-2.5 py-1 rounded font-sans uppercase font-bold tracking-wider">
                  Safe Zone
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Impact statistics */}
          <div className="bg-[#FCFAF7] rounded-[24px] p-8 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute bottom-0 left-0 w-36 h-36 bg-[#064E3B]/5 rounded-full filter blur-xl"></div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-6 border border-teal-200">
                <LineChart className="w-5 h-5" />
              </div>
              <h3 className="font-serif italic font-bold text-xl text-stone-900 mb-2">Dynamic Impact Analytics</h3>
              <p className="font-sans text-xs text-stone-600 leading-relaxed">
                Track personal lifecycle milestones. See live accumulations of solid waste landfills prevented, carbon savings, water saved, circular earnings, and Community challenges rank.
              </p>
            </div>

            <div className="mt-6 p-3 bg-[#FAF9F6] rounded-xl border border-[#064E3B]/10 text-xs flex justify-between items-center">
              <div>
                <span className="text-stone-400 text-[10px] uppercase font-bold tracking-wider">Lifetime Rank</span>
                <span className="font-bold text-stone-800 block mt-0.5">Top 3% Swappers</span>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
