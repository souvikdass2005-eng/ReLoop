import React from 'react';
import { Search, Hammer, MapPin, Star, BookOpen, Clock, AlertCircle, Wrench, ShieldAlert } from 'lucide-react';

export default function RepairHub() {
  const [data, setData] = React.useState<any>(null);
  const [searchVal, setSearchVal] = React.useState('');
  const [selectedExpert, setSelectedExpert] = React.useState<any>(null);

  React.useEffect(() => {
    fetch('/api/repair-hub')
      .then(res => res.json())
      .then(resData => setData(resData))
      .catch(err => console.error(err));
  }, []);

  if (!data) {
    return (
      <div className="flex justify-center py-16">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-[#FAF9F6] border-t-[#064E3B]"></div>
      </div>
    );
  }

  // Filter experts
  const filteredExperts = data.experts.filter((e: any) =>
    e.name.toLowerCase().includes(searchVal.toLowerCase()) ||
    e.specialties.some((s: string) => s.toLowerCase().includes(searchVal.toLowerCase()))
  );

  return (
    <div className="space-y-8 pb-16">
      
      {/* Search Header Banner */}
      <div className="bg-[#FAF9F6] p-6 rounded-[24px] border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fade-in">
        <div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#064E3B] uppercase tracking-wider font-sans bg-[#064E3B]/10 py-1 px-3 rounded-full border border-[#064E3B]/20 mb-2">
            <Wrench className="w-3.5 h-3.5" />
            Repair & Upcycle Hub
          </span>
          <h2 className="font-serif italic font-bold text-2xl text-stone-900 leading-tight">Revive Your Valued Goods</h2>
          <p className="text-stone-500 font-sans text-xs mt-1 leading-relaxed max-w-lg font-medium">
            Consult specialized local upcyclers, find proximity-matched workshops, and follow interactive repair guides to keep items active.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative w-full md:w-80 shrink-0">
          <input
            type="text"
            placeholder="Search expert specialty or center..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full bg-white border-2 border-[#064E3B]/20 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Proximity Expert Locator Directory */}
        <div className="lg:col-span-7 bg-[#FCFAF7] rounded-[24px] p-6 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] space-y-4">
          <div className="flex justify-between items-center pb-2 border-b-2 border-[#064E3B]/10">
            <h3 className="font-serif italic font-bold text-lg text-[#064E3B]">Verified Local Experts</h3>
            <span className="text-[10px] text-stone-550 font-sans font-bold uppercase tracking-wider">
              {filteredExperts.length} found
            </span>
          </div>

          <div className="space-y-4 pt-2">
            {filteredExperts.map((expert: any) => (
              <div
                key={expert.id}
                onClick={() => setSelectedExpert(expert)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  selectedExpert?.id === expert.id
                    ? 'border-[#064E3B] bg-[#064E3B]/10 shadow-[2px_2px_0px_0px_rgba(6,78,59,1)]'
                    : 'border-[#064E3B]/15 bg-[#FAF9F6]/50 hover:border-[#064E3B]/30'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-sans font-bold text-sm text-stone-850">{expert.name}</h4>
                    <span className="text-[10px] text-stone-400 flex items-center gap-1 mt-1 font-sans font-medium">
                      <MapPin className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                      {expert.distance}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 bg-amber-50 rounded px-2 py-0.5 border border-amber-200">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-[10px] font-sans font-bold text-amber-700">{expert.rating}</span>
                  </div>
                </div>

                {/* Specialties pills row */}
                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-stone-200/30">
                  {expert.specialties.map((spec: string, idx: number) => (
                    <span key={idx} className="bg-[#EAE6DF]/45 text-stone-700 border border-[#064E3B]/10 px-2.5 py-0.5 rounded text-[10px] font-bold">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Booking Details or Tutorials card */}
        <div className="lg:col-span-5 bg-[#FCFAF7] rounded-[24px] p-6 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] flex flex-col justify-between min-h-[350px]">
          {selectedExpert ? (
            <div className="space-y-5">
              <div className="pb-3 border-b-2 border-[#064E3B]/10">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#064E3B] font-sans">Specialized Service Partner</span>
                <h3 className="font-serif italic font-bold text-lg text-stone-900 mt-1">{selectedExpert.name}</h3>
                <span className="text-xs text-stone-500 block mt-1">{selectedExpert.distance}</span>
              </div>

              <div className="p-4 bg-[#FAF9F6] border-2 border-[#064E3B]/15 rounded-2xl text-xs space-y-3 font-sans font-medium">
                <div className="flex justify-between">
                  <span className="text-stone-400">Trading Center Hours:</span>
                  <strong className="text-stone-800">09:00 AM - 06:00 PM</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">ReLoop Certification:</span>
                  <strong className="text-[#064E3B]">A-Grade Verified Hub</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Specialty Scope:</span>
                  <strong className="text-[#064E3B] truncate max-w-[200px]">{selectedExpert.specialties.join(', ')}</strong>
                </div>
              </div>

              <div className="p-3 bg-[#064E3B]/10 rounded-xl border border-[#064E3B]/20 flex items-start gap-2 text-xs text-[#064E3B]">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <p className="font-sans leading-relaxed font-semibold">
                  ReLoop swappers receive <strong>15% discount</strong> on certified repair projects here. Showing your circular digital passport verified tag automatically unlocks this corporate benefit.
                </p>
              </div>

              <button
                onClick={() => alert(`Expert Booking Request submitted to ${selectedExpert.name}! They will reply to your inbox within 2 hours.`)}
                className="w-full bg-[#064E3B] hover:bg-[#043327] text-white text-xs font-bold py-3.5 rounded-xl transition-all shadow-sm cursor-pointer"
              >
                Inquire & Book Service
              </button>
            </div>
          ) : (
            <div className="text-center py-12 flex flex-col items-center justify-center space-y-4 my-auto">
              <div className="w-12 h-12 rounded-full bg-[#064E3B]/10 flex items-center justify-center text-[#064E3B]">
                <Hammer className="w-6 h-6" />
              </div>
              <div className="max-w-[240px]">
                <h4 className="font-serif italic font-bold text-base text-stone-850">Select an Expert</h4>
                <p className="text-xs text-stone-500 font-sans mt-1">
                  Click on any local refurbished expert or center listing to review certified schedules and ReLoop partner discounts.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Upcycling Guides & Lectures tutorials section */}
      <div className="bg-[#FCFAF7] rounded-[24px] p-6 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] space-y-4">
        <div>
          <h3 className="font-serif italic font-bold text-lg text-[#064E3B]">Featured Upcycling Tutorials</h3>
          <p className="text-xs text-stone-500 font-sans mt-0.5 font-medium">Follow expert guides to repair, oil, polish, and extend the lifespan of mid-century wood, vintage electronics, and apparel.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {data.tutorials.map((tut: any, idx: number) => (
            <div key={idx} className="p-4 rounded-2xl border-2 border-[#064E3B]/10 bg-[#FAF9F6] flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center text-[10px] text-stone-500 font-bold mb-3 font-mono">
                  <span className="flex items-center gap-1 uppercase">
                    <BookOpen className="w-3.5 h-3.5 text-[#064E3B]" />
                    {tut.difficulty}
                  </span>
                  <span className="flex items-center gap-0.5">
                    <Clock className="w-3.5 h-3.5" />
                    {tut.duration}
                  </span>
                </div>
                <h4 className="font-sans font-bold text-sm text-stone-850 leading-snug">{tut.title}</h4>
              </div>

              <div className="flex justify-between items-center text-[11px] text-stone-400 mt-6 pt-3 border-t border-stone-200/40 font-semibold">
                <span>{tut.views}</span>
                <span className="text-amber-600 font-bold font-sans">{tut.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
