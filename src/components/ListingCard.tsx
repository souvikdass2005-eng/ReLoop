import React from 'react';
import { ShieldCheck, Leaf, QrCode, Sparkles } from 'lucide-react';
import { Listing } from '../types';

interface ListingCardProps {
  key?: string | number;
  listing: Listing;
  onOpenPassport: (listing: Listing) => void;
  onPlaceTransaction: (listing: Listing) => void;
}

export default function ListingCard({ listing, onOpenPassport, onPlaceTransaction }: ListingCardProps) {
  // Score styling logic
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-[#064E3B] text-white';
    if (score >= 75) return 'bg-emerald-600/90 text-white';
    return 'bg-[#EAE6DF]/70 text-[#064E3B] border border-[#064E3B]/25';
  };

  return (
    <div className="glass-card rounded-[24px] p-4 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-500 group relative">
      <div>
        {/* Display Image & Score Badge Overlay */}
        <div className="relative w-full h-56 rounded-xl overflow-hidden mb-4 bg-[#FAF9F6]">
          <img
            src={listing.image}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className={`absolute top-3 right-3 px-3 py-1.5 rounded-full font-sans text-xs font-semibold flex items-center gap-1 shadow-md ${getScoreColor(listing.sustainabilityScore)}`}>
            <Leaf className="w-3 h-3 fill-current" />
            <span>Score {listing.sustainabilityScore}</span>
          </div>

          <div className="absolute bottom-2 left-2 bg-[#064E3B]/80 backdrop-blur-md text-[#FAF9F6] px-2.5 py-1 rounded-md text-[10px] font-sans tracking-wider uppercase font-bold">
            {listing.category}
          </div>
        </div>

        {/* Header information */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-sans font-bold text-base text-stone-800 tracking-tight group-hover:text-[#064E3B] transition-colors leading-snug">
            {listing.title}
          </h3>
        </div>

        {/* Condition & Verification */}
        <div className="flex items-center gap-1.5 mb-3 text-xs text-stone-500">
          <span className="px-2.5 py-0.5 rounded-full bg-stone-200/60 font-semibold text-stone-700">
            {listing.condition}
          </span>
          <span className="flex items-center gap-0.5 text-[#064E3B] font-bold">
            <ShieldCheck className="w-4 h-4 text-[#064E3B]" />
            Verified Authentic
          </span>
        </div>

        {/* Product Brief Description */}
        <p className="text-xs text-stone-600 font-sans line-clamp-2 leading-relaxed mb-4">
          {listing.description}
        </p>
      </div>

      <div className="mt-auto">
        {/* Dynamic environmental stats */}
        <div className="flex gap-2 p-2.5 bg-[#EAE6DF]/60 rounded-xl border border-[#064E3B]/10 text-[11px] text-stone-600 mb-4 justify-between items-center">
          <div className="flex flex-col">
            <span className="text-stone-400 font-sans leading-none uppercase text-[9px] font-bold tracking-widest">CO2 Saved</span>
            <span className="font-bold text-[#064E3B] mt-0.5">{listing.carbonSaved} kg</span>
          </div>
          <div className="h-6 w-px bg-stone-200"></div>
          <div className="flex flex-col">
            <span className="text-stone-400 font-sans leading-none uppercase text-[9px] font-bold tracking-widest">Water Saved</span>
            <span className="font-bold text-emerald-600 mt-0.5">{listing.waterSaved}L</span>
          </div>
          <div className="h-6 w-px bg-stone-200"></div>
          <div className="flex flex-col">
            <span className="text-stone-400 font-sans leading-none uppercase text-[9px] font-bold tracking-widest">Waste Diverted</span>
            <span className="font-bold text-orange-600 mt-0.5">{listing.wastePrevented} kg</span>
          </div>
        </div>

        {/* Buttons and Pricing */}
        <div className="flex items-center justify-between pt-2 border-t border-[#064E3B]/10">
          <div>
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block leading-none">
              Resale Value
            </span>
            <span className="font-sans font-bold text-lg text-[#064E3B]">
              {listing.price === 0 ? 'Free' : `$${listing.price.toLocaleString()}`}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* View Passport */}
            <button
              onClick={() => onOpenPassport(listing)}
              title="Display Digital Passport"
              className="p-2 text-[#064E3B] hover:bg-[#EAE6DF] rounded-xl transition-all border border-[#064E3B]/20 cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
            </button>

            {/* Main Action (Buy / Swap / Rent / Donate) */}
            <button
              onClick={() => onPlaceTransaction(listing)}
              className="artistic-btn px-4 py-2 text-xs font-bold leading-none cursor-pointer text-white shadow-sm"
            >
              {listing.type === 'Buy' ? 'Buy Now' : listing.type === 'Swap' ? 'Request Swap' : listing.type === 'Rent' ? 'Rent' : 'Acquire'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
