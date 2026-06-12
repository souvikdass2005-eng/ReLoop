import React from 'react';
import { Leaf, ArrowRight, CheckCircle } from 'lucide-react';

export default function Footer() {
  const [subscribed, setSubscribed] = React.useState(false);
  const [email, setEmail] = React.useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#EAE6DF] border-t-2 border-[#064E3B]/10 w-full py-16 px-4 sm:px-6 lg:px-8 z-10 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Information Section */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#064E3B] flex items-center justify-center text-white border border-[#064E3B]/10">
              <Leaf className="w-4 h-4" />
            </div>
            <span className="font-serif italic font-bold text-xl text-[#064E3B] tracking-tight">ReLoop</span>
          </div>
          <p className="font-sans text-sm text-stone-600 leading-relaxed max-w-xs">
            Elevating the circular economy through premium experiences, robust digital passports, and real-time environmental tracking.
          </p>
          <p className="font-sans text-xs text-stone-400 pt-8">
            © 2026 ReLoop Circular Economy platform. All rights reserved.
          </p>
        </div>

        {/* Platform Links */}
        <div>
          <h5 className="font-sans font-bold text-sm text-stone-800 uppercase tracking-wider mb-4">Platform</h5>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#marketplace" className="text-stone-500 hover:text-[#064E3B] font-medium transition-colors">
                Browse Marketplace
              </a>
            </li>
            <li>
              <a href="#passport-info" className="text-stone-500 hover:text-[#064E3B] font-medium transition-colors">
                Digital Passports
              </a>
            </li>
            <li>
              <a href="#impact" className="text-stone-500 hover:text-[#064E3B] font-medium transition-colors">
                Community Impact
              </a>
            </li>
            <li>
              <a href="#repair" className="text-stone-500 hover:text-[#064E3B] font-medium transition-colors">
                Repair Network Centers
              </a>
            </li>
          </ul>
        </div>

        {/* Company / Science Links */}
        <div>
          <h5 className="font-sans font-bold text-sm text-stone-800 uppercase tracking-wider mb-4">Company</h5>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#manifesto" className="text-stone-500 hover:text-[#064E3B] font-medium transition-colors">
                Sustainability Manifesto
              </a>
            </li>
            <li>
              <a href="#community" className="text-stone-500 hover:text-[#064E3B] font-medium transition-colors">
                Community Forums
              </a>
            </li>
            <li>
              <a href="#careers" className="text-stone-500 hover:text-[#064E3B] font-medium transition-colors">
                Ecological Careers
              </a>
            </li>
            <li>
              <a href="#faq" className="text-stone-500 hover:text-[#064E3B] font-medium transition-colors">
                Support & FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter subscription */}
        <div className="flex flex-col space-y-4">
          <h5 className="font-sans font-bold text-sm text-stone-800 uppercase tracking-wider mb-2">Subscribe</h5>
          <p className="font-sans text-xs text-stone-500 leading-relaxed">
            Register your email to earn exclusive badges and get curated listings of high-score circular items.
          </p>
          
          {subscribed ? (
            <div className="flex items-center gap-2 text-xs text-[#064E3B] font-bold bg-[#064E3B]/10 p-3.5 rounded-xl border border-[#064E3B]/20">
              <CheckCircle className="w-4 h-4 text-[#064E3B]" />
              <span>You have joined the circular updates list!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex max-w-sm rounded-xl overflow-hidden border-2 border-[#064E3B] bg-[#FAF9F6] shadow-[2px_2px_0px_0px_rgba(6,78,59,1)]">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="w-full bg-transparent border-none px-4 py-2.5 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                className="bg-[#064E3B] text-[#FAF9F6] px-5 py-2.5 hover:bg-[#043327] transition-all shrink-0 flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

      </div>
    </footer>
  );
}
