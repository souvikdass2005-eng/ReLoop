import React from 'react';
import { X, QrCode, Shield, History, Hammer, Milestone, Info } from 'lucide-react';
import { Listing } from '../types';

interface PassportDisplayProps {
  listing: Listing;
  onClose: () => void;
}

export default function PassportDisplay({ listing, onClose }: PassportDisplayProps) {
  const passport = listing.passport;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-[#F5F5F0] rounded-[28px] w-full max-w-2xl border-2 border-[#064E3B] shadow-[6px_6px_0px_0px_rgba(6,78,59,1)] relative overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Top Header Background Accent */}
        <div className="h-1.5 bg-gradient-to-r from-[#064E3B] via-[#10b981] to-amber-500 w-full"></div>

        {/* Header toolbar */}
        <div className="p-6 border-b border-[#064E3B]/10 flex justify-between items-center bg-[#FAF9F6]/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 text-[#064E3B] flex items-center justify-center border border-[#064E3B]/25">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif italic font-bold text-lg text-[#064E3B] leading-tight">Circular Digital Passport</h2>
              <span className="text-[10px] uppercase font-bold tracking-widest font-sans text-stone-500">
                PASSPORT-ID: #{passport.id}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#EAE6DF] rounded-full text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Main Item Brief Cards */}
          <div className="flex items-center gap-4 p-4 bg-[#FAF9F6] rounded-2xl border border-[#064E3B]/15">
            <img src={listing.image} alt={listing.title} className="w-20 h-20 rounded-xl object-cover" />
            <div>
              <p className="text-stone-400 text-[10px] font-bold uppercase tracking-wider font-sans leading-none">Registered Product</p>
              <h3 className="font-sans font-bold text-base text-stone-800 mt-1 leading-snug">{listing.title}</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2.5 py-1 rounded-full bg-[#064E3B]/10 text-[#064E3B] border border-[#064E3B]/20 font-sans text-[10px] font-bold">
                  Refurbished Integrity
                </span>
                <span className="text-stone-500 font-sans text-xs">Sustainability Rating: <strong className="text-[#064E3B]">{listing.sustainabilityScore}/100</strong></span>
              </div>
            </div>
          </div>

          {/* Section 1: Material Composition Assessment */}
          <div className="space-y-2">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-stone-500 flex items-center gap-1.5 matches-heading">
              <Shield className="w-3.5 h-3.5 text-[#064E3B]" />
              Material & Recyclability Appraisal
            </h4>
            <div className="p-4 bg-[#EAE6DF]/40 rounded-2xl border border-[#064E3B]/10 text-stone-600 text-xs leading-relaxed font-sans">
              {passport.materialAssessment}
            </div>
          </div>

          {/* Section 2: Repair Logs & Upcycling history */}
          <div className="space-y-3">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#064E3B] flex items-center gap-1.5">
              <Hammer className="w-3.5 h-3.5 text-amber-600" />
              Verified Refurbishment & Repair Logs
            </h4>
            {passport.repairHistory.length === 0 ? (
              <div className="p-4 bg-[#FAF9F6] text-stone-400 text-xs italic text-center rounded-xl border border-dashed border-[#064E3B]/15">
                No active external repairs logged. Material analysis and mechanical frame components remain in original factory tolerances.
              </div>
            ) : (
              <div className="space-y-2.5">
                {passport.repairHistory.map((rep, idx) => (
                  <div key={idx} className="p-4 bg-[#FAF9F6] rounded-xl border border-[#064E3B]/15 flex justify-between items-start text-xs">
                    <div>
                      <p className="font-bold text-stone-800">{rep.description}</p>
                      <p className="text-stone-400 text-[10px] mt-1">Refurbished by: <strong className="text-stone-600">{rep.expert}</strong></p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-[#064E3B] block">${rep.cost}</span>
                      <span className="text-[10px] text-stone-400 font-mono mt-1 block">{rep.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section 3: Detailed Circular Timeline */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-stone-500 flex items-center gap-1.5">
              <Milestone className="w-3.5 h-3.5 text-blue-600" />
              Product Lifecycle Timeline
            </h4>
            <div className="relative pl-6 border-l-2 border-[#064E3B]/20 space-y-5 ml-2">
              {passport.lifecycleTimeline.map((node, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline dot */}
                  <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-[#064E3B] shadow-sm"></span>
                  <div className="text-xs">
                    <span className="font-semibold text-stone-400 text-[10px] font-mono">{node.date}</span>
                    <h5 className="font-bold text-stone-800 mt-0.5 leading-snug">{node.title}</h5>
                    <p className="text-stone-500 font-sans mt-0.5 leading-relaxed">{node.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Ownership Transfers (Historical Trust Index) */}
          <div className="space-y-2">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-stone-500 flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-[#064E3B]" />
              Chain of Stewardship & Ownership Locks
            </h4>
            <div className="space-y-1.5">
              {passport.ownershipHistory.map((owner, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs p-2.5 bg-[#FAF9F6] rounded-xl border border-[#064E3B]/10">
                  <span className="font-medium text-stone-700">{owner.ownerName}</span>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-[10px] text-stone-400 font-bold uppercase py-0.5 px-2 bg-[#EAE6DF] rounded">
                      {owner.action}
                    </span>
                    <span className="text-[10px] text-stone-400 font-mono leading-none">{owner.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="p-4 bg-[#EAE6DF]/60 border-t border-[#064E3B]/15 flex items-center gap-2.5 text-xs text-stone-600">
          <Info className="w-4 h-4 text-[#064E3B] shrink-0" />
          <p className="font-sans leading-relaxed">
            This passport is registered on ReLoop's public registry. Every repair and ownership transfer is verified via circular hashing signatures.
          </p>
        </div>

      </div>
    </div>
  );
}
