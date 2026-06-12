import React from 'react';
import { X, Sparkles, AlertTriangle, ArrowRight, Save, Leaf, ShieldAlert } from 'lucide-react';
import { Listing } from '../types';

interface AiAssistantModalProps {
  onClose: () => void;
  onAddListing: (listing: Partial<Listing>) => void;
}

export default function AiAssistantModal({ onClose, onAddListing }: AiAssistantModalProps) {
  // Input fields
  const [keyword, setKeyword] = React.useState('');
  const [category, setCategory] = React.useState('Electronics');
  const [condition, setCondition] = React.useState('Very Good');
  const [listingType, setListingType] = React.useState<'Buy' | 'Rent' | 'Swap' | 'Donate'>('Buy');

  // Loading and results
  const [loading, setLoading] = React.useState(false);
  const [loadingStep, setLoadingStep] = React.useState(0);
  const [aiResult, setAiResult] = React.useState<any | null>(null);

  const loadingMessages = [
    'Appraising material composition index...',
    'Consulting Gemini circular lifecycle indices...',
    'Estimating diverted landfills and water preservation ratios...',
    'Synthesizing carbon offset reports and writing descriptions...',
    'Compiling smart digital passport registry... Almost done!'
  ];

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleAiAppraise = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setLoading(true);
    setAiResult(null);

    try {
      const response = await fetch('/api/listings/ai-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword, category, condition })
      });
      const data = await response.json();
      setAiResult(data);
    } catch (err) {
      console.error('AI Appraisal failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCommitToMarket = () => {
    if (!aiResult) return;
    
    onAddListing({
      title: aiResult.title,
      description: aiResult.description,
      price: listingType === 'Donate' ? 0 : aiResult.price,
      category: category as any,
      condition: condition as any,
      type: listingType,
      sustainabilityScore: aiResult.sustainabilityScore,
      carbonSaved: aiResult.carbonSaved,
      waterSaved: aiResult.waterSaved,
      wastePrevented: aiResult.wastePrevented,
      image: getPlaceholderImage(category)
    });
    
    onClose();
  };

  const getPlaceholderImage = (cat: string) => {
    switch (cat) {
      case 'Electronics':
        return 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&q=80&w=600';
      case 'Furniture':
        return 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=600';
      case 'Fashion':
        return 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=600';
      case 'Books':
        return 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600';
      case 'Sports':
        return 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600';
      case 'Appliances':
        return 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=600';
      default:
        return 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&q=80&w=600';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-[#F5F5F0] rounded-[28px] w-full max-w-2xl border-2 border-[#064E3B] shadow-[6px_6px_0px_0px_rgba(6,78,59,1)] relative overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Colorful border indicator */}
        <div className="h-1.5 bg-gradient-to-r from-[#064E3B] via-emerald-600 to-amber-505 w-full"></div>

        {/* Header bar */}
        <div className="p-6 border-b border-[#064E3B]/10 flex justify-between items-center bg-[#FAF9F6]/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 text-[#064E3B] flex items-center justify-center border border-[#064E3B]/25">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif italic font-bold text-lg text-[#064E3B] leading-tight">AI Product Listing Assistant</h2>
              <p className="text-xs text-stone-500 font-sans mt-0.5">Appraise objects and audit sustainability values instantly via Gemini</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#EAE6DF] rounded-full text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Main appraisal trigger form */}
          {!aiResult && !loading && (
            <form onSubmit={handleAiAppraise} className="space-y-4">
              <div className="p-4 bg-[#EAE6DF]/60 rounded-2xl border border-[#064E3B]/10 text-xs text-stone-600 font-sans leading-relaxed flex items-start gap-2.5">
                <Leaf className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <p>
                  To secure an accurate eco appraisal score, enter a brief keyword description of your item (e.g., "Vintage Patagonia windbreaker jacket" or "Oskar Solid Oak writing desk").
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold font-sans uppercase tracking-wider text-stone-500 mb-1">
                  Product Context / Keyword
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vintage leather messenger bag, Sony WH-1000XM4"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full bg-[#FAF9F6] border-2 border-[#064E3B]/20 rounded-xl px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#064E3B] focus:border-[#064E3B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold font-sans uppercase tracking-wider text-stone-500 mb-1">
                    System Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#FAF9F6] border-2 border-[#064E3B]/20 rounded-xl px-4 py-3 text-sm text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#064E3B] focus:border-[#064E3B]"
                  >
                    {['Electronics', 'Furniture', 'Fashion', 'Books', 'Sports', 'Appliances', 'Home Decor', 'Collectibles'].map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold font-sans uppercase tracking-wider text-stone-500 mb-1">
                    Condition Level
                  </label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full bg-[#FAF9F6] border-2 border-[#064E3B]/20 rounded-xl px-4 py-3 text-sm text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#064E3B] focus:border-[#064E3B]"
                  >
                    {['New', 'Like New', 'Very Good', 'Good', 'Fair'].map((cond) => (
                      <option key={cond} value={cond}>{cond}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold font-sans uppercase tracking-wider text-stone-500 mb-2">
                  Marketplace Intention
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Buy', 'Rent', 'Swap', 'Donate'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setListingType(t)}
                      className={`py-3 px-3 rounded-xl border-2 text-xs font-bold font-sans capitalize transition-all cursor-pointer ${
                        listingType === t
                          ? 'bg-[#064E3B] text-white border-[#064E3B] shadow-sm'
                          : 'bg-[#FAF9F6] border-[#064E3B]/10 text-stone-600 hover:bg-[#EAE6DF]/30'
                      }`}
                    >
                      {t === 'Buy' ? 'Sell Item' : t === 'Swap' ? 'Swap Trade' : t === 'Rent' ? 'Rent' : 'Free Donation'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="artistic-btn w-full py-4 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md leading-none text-[#F5F5F0]"
                >
                  <Sparkles className="w-4 h-4 fill-current animate-pulse" />
                  Appraise with Gemini Auditor
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* AI Loader Screen */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-16 space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-[#EAE6DF] border-t-[#064E3B] animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-[#064E3B] animate-pulse" />
                </div>
              </div>
              <p className="font-sans text-sm font-semibold text-stone-800 animate-pulse text-center">
                {loadingMessages[loadingStep]}
              </p>
              <span className="text-[10px] text-stone-400 font-sans tracking-wide uppercase">
                Calculating carbon metrics and secondary value lists...
              </span>
            </div>
          )}

          {/* AI Appraisal Accomplishment Report */}
          {aiResult && !loading && (
            <div className="space-y-5">
              
              <div className="p-4 bg-[#064E3B]/10 rounded-2xl border border-[#064E3B]/20 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#064E3B] uppercase tracking-wider font-sans">
                    Audit Complete • Verified Circular Compliance
                  </h4>
                  <p className="text-stone-700 text-xs font-sans leading-relaxed mt-1">
                    Gemini successfully evaluated this product. Listing is approved with a high-fidelity sustainability score based on lifecycle preservation.
                  </p>
                </div>
              </div>

              {/* Recommended details layout */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#064E3B]/10">
                  <span className="text-[10px] font-sans font-semibold text-stone-400 uppercase tracking-widest block leading-none">Sustainability Score</span>
                  <span className="font-sans font-extrabold text-[#064E3B] text-xl block mt-1.5">{aiResult.sustainabilityScore} / 100</span>
                </div>
                <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#064E3B]/10">
                  <span className="text-[10px] font-sans font-semibold text-stone-400 uppercase tracking-widest block leading-none">Carbon Diverted</span>
                  <span className="font-sans font-extrabold text-stone-800 text-xl block mt-1.5">{aiResult.carbonSaved} kg CO₂</span>
                </div>
                <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#064E3B]/10">
                  <span className="text-[10px] font-sans font-semibold text-stone-400 uppercase tracking-widest block leading-none">Recommended Pricing</span>
                  <span className="font-sans font-extrabold text-stone-800 text-xl block mt-1.5">
                    {listingType === 'Donate' ? 'Free' : `$${aiResult.price}`}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold font-sans text-stone-500 uppercase tracking-wider matches-heading">AI Optimized Title</label>
                <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#064E3B]/10 text-sm font-semibold text-stone-800">
                  {aiResult.title}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold font-sans text-stone-500 uppercase tracking-wider matches-heading">Generated Description</label>
                <div className="p-3.5 bg-[#FAF9F6] rounded-xl border border-[#064E3B]/10 text-xs text-stone-600 leading-relaxed font-sans">
                  {aiResult.description}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold font-sans text-stone-500 uppercase tracking-wider matches-heading">Environmental Impact breakdown</label>
                <div className="p-4 bg-[#EAE6DF]/30 rounded-2xl border border-[#064E3B]/10 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-stone-400 block font-medium">Water preservation:</span>
                    <strong className="text-[#064E3B] font-bold">{aiResult.waterSaved?.toLocaleString()} Liters</strong>
                  </div>
                  <div>
                    <span className="text-stone-400 block font-medium">Solid Waste landfill diversion:</span>
                    <strong className="text-orange-700 font-bold">{aiResult.wastePrevented} kg of materials</strong>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold font-sans text-stone-500 uppercase tracking-wider">AI Material Appraisal</label>
                <div className="p-3 bg-[#EAE6DF]/30 border border-[#064E3B]/10 rounded-xl text-xs text-stone-500 italic font-sans leading-relaxed">
                  {aiResult.materialAssessment}
                </div>
              </div>

              {/* Action bar and checkout to main feeds */}
              <div className="pt-4 flex gap-3 border-t border-[#064E3B]/10">
                <button
                  type="button"
                  onClick={() => setAiResult(null)}
                  className="w-1/3 bg-[#EAE6DF]/70 hover:bg-[#EAE6DF] text-stone-700 text-xs font-bold py-3.5 rounded-xl transition-all cursor-pointer"
                >
                  Recalculate
                </button>
                <button
                  type="button"
                  onClick={handleCommitToMarket}
                  className="w-2/3 artistic-btn text-[#F5F5F0] font-sans text-xs font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Publish To Marketplace
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
