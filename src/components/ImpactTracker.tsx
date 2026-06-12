import React from 'react';
import { Award, Flame, Zap, Compass, Calculator, Leaf, DollarSign, Archive, Globe, Sparkles, CheckCircle } from 'lucide-react';
import { UserStats, EcoChallenge } from '../types';

interface ImpactTrackerProps {
  userStats: UserStats;
  challenges: EcoChallenge[];
  onClaimReward: (challengeId: string) => void;
}

export default function ImpactTracker({ userStats, challenges, onClaimReward }: ImpactTrackerProps) {
  // Carbon savings calculator interactive state
  const [calcCategory, setCalcCategory] = React.useState('Electronics');
  const [calcQuantity, setCalcQuantity] = React.useState(1);
  const [calcResult, setCalcResult] = React.useState({ co2: 35, water: 600, waste: 2 });

  React.useEffect(() => {
    let multiplier = 1;
    switch (calcCategory) {
      case 'Electronics':
        setCalcResult({ co2: 35 * calcQuantity, water: 600 * calcQuantity, waste: 1.8 * calcQuantity });
        break;
      case 'Furniture':
        setCalcResult({ co2: 65 * calcQuantity, water: 1200 * calcQuantity, waste: 28 * calcQuantity });
        break;
      case 'Fashion':
        setCalcResult({ co2: 9 * calcQuantity, water: 2450 * calcQuantity, waste: 0.8 * calcQuantity });
        break;
      case 'Books':
        setCalcResult({ co2: 2.5 * calcQuantity, water: 150 * calcQuantity, waste: 0.5 * calcQuantity });
        break;
      case 'Sports':
        setCalcResult({ co2: 38 * calcQuantity, water: 800 * calcQuantity, waste: 12 * calcQuantity });
        break;
    }
  }, [calcCategory, calcQuantity]);

  // Achievements
  const allAchievements = [
    { name: 'Eco Hero', desc: 'Divert over 50kg of landfills', icon: Award, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    { name: 'Zero Waste Scholar', desc: 'List at least 3 second-life products', icon: BookIcon, color: 'text-blue-700 bg-blue-50 border-blue-200' },
    { name: 'Verified Pioneer', desc: 'Complete 10 error-free swapping requests', icon: ShieldCheckIcon, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
    { name: 'Upcycle Master', desc: 'Accurately publish a detailed repair history', icon: HammerIcon, color: 'text-amber-700 bg-amber-50 border-amber-200' }
  ];

  function BookIcon(props: any) { return <Zap className="w-4 h-4" /> }
  function ShieldCheckIcon(props: any) { return <CheckCircle className="w-4 h-4" /> }
  function HammerIcon(props: any) { return <Compass className="w-4 h-4" /> }

  return (
    <div className="space-y-8 pb-16">
      
      {/* Top Banner Dashboard Row */}
      <div className="relative rounded-[24px] p-8 bg-[#064E3B] border-2 border-[#064E3B] text-[#FAF9F6] overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,0.12)]">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full filter blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#EAE6DF] font-sans">
              Circular Stewardship Index
            </span>
            <h2 className="font-serif italic font-bold text-3xl mt-1 leading-tight">My Planetary Contribution</h2>
            <p className="text-sm text-[#EAE6DF]/90 font-sans mt-2 max-w-lg leading-relaxed">
              Every pre-loved item you purchase, swap, or donate diverts resources from toxic waste streams. Thank you for making circular design choice!
            </p>
          </div>

          <div className="bg-[#FCFAF7]/10 backdrop-blur-md rounded-2xl p-4 border border-[#FCFAF7]/20 shrink-0 text-center">
            <span className="text-[10px] text-emerald-200 font-bold uppercase tracking-widest block font-sans">Platform Reputation</span>
            <span className="font-sans font-black text-2xl block mt-1">{userStats.repScore} / 5.0</span>
            <span className="inline-flex items-center gap-1 text-[10px] py-0.5 px-2.5 bg-white/20 mt-2 rounded-full font-semibold">
              <Zap className="w-3 h-3 text-amber-300 fill-amber-300" />
              Verified Circular Trader
            </span>
          </div>
        </div>
      </div>

      {/* Stats Counter Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-[#FCFAF7] rounded-[18px] p-5 border-2 border-[#064E3B] shadow-[2px_2px_0px_0px_rgba(6,78,59,1)]">
          <span className="text-[10px] font-sans font-bold text-stone-500 uppercase tracking-wider block">Items Reused</span>
          <span className="text-2xl font-black text-stone-900 block mt-2">{userStats.itemsReused}</span>
          <p className="text-[11px] text-[#064E3B] font-bold font-sans mt-1">Extended Lifecycles</p>
        </div>

        <div className="bg-[#FCFAF7] rounded-[18px] p-5 border-2 border-[#064E3B] shadow-[2px_2px_0px_0px_rgba(6,78,59,1)]">
          <span className="text-[10px] font-sans font-bold text-stone-500 uppercase tracking-wider block">CO2 Emissions Saved</span>
          <span className="text-2xl font-black text-emerald-800 block mt-2">{userStats.carbonSaved} kg</span>
          <p className="text-[11px] text-stone-500 font-sans mt-1">Diverted Equivalents</p>
        </div>

        <div className="bg-[#FCFAF7] rounded-[18px] p-5 border-2 border-[#064E3B] shadow-[2px_2px_0px_0px_rgba(6,78,59,1)]">
          <span className="text-[10px] font-sans font-bold text-stone-500 uppercase tracking-wider block">Landfill Prevented</span>
          <span className="text-2xl font-black text-orange-700 block mt-2">{userStats.wasteDiverted} kg</span>
          <p className="text-[11px] text-stone-500 font-sans mt-1">Diverted Solid Waste</p>
        </div>

        <div className="bg-[#FCFAF7] rounded-[18px] p-5 border-2 border-[#064E3B] shadow-[2px_2px_0px_0px_rgba(6,78,59,1)]">
          <span className="text-[10px] font-sans font-bold text-stone-450 uppercase tracking-wider block">Money Earned</span>
          <span className="text-2xl font-black text-stone-950 block mt-2">${userStats.moneyEarned}</span>
          <p className="text-[11px] text-[#064E3B] font-bold font-sans mt-1">Durable Assets sold</p>
        </div>

        <div className="bg-[#EAE6DF]/40 rounded-[18px] p-5 border-2 border-[#064E3B] col-span-2 lg:col-span-1 shadow-[2px_2px_0px_0px_rgba(6,78,59,1)]">
          <span className="text-[10px] font-sans font-bold text-stone-500 uppercase tracking-wider block">Est. Financial Savings</span>
          <span className="text-2xl font-black text-teal-800 block mt-2">${userStats.moneySaved}</span>
          <p className="text-[11px] text-stone-500 font-sans mt-1">Saved vs Buying New</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Active Gamified Challenges List */}
        <div className="lg:col-span-7 bg-[#FCFAF7] rounded-[24px] p-6 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] space-y-4">
          <div>
            <h3 className="font-serif italic font-bold text-lg text-[#064E3B]">Eco-Trust Community Challenges</h3>
            <p className="text-xs text-stone-500 font-sans mt-0.5">Complete missions to log verification achievements and increase circular swapper rating.</p>
          </div>

          <div className="space-y-4 pt-2">
            {challenges.map((ch) => {
              const progressRatio = Math.min((ch.currentValue / ch.targetValue) * 100, 100);
              return (
                <div key={ch.id} className="p-4 rounded-2xl border-2 border-[#064E3B]/15 bg-[#FAF9F6]/40 relative">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="font-sans font-bold text-sm text-stone-800">{ch.title}</h4>
                      <p className="text-xs text-stone-500 font-sans mt-1 leading-relaxed">{ch.description}</p>
                    </div>
                    {ch.completed ? (
                      <span className="bg-[#064E3B]/10 border border-[#064E3B]/20 text-[#064E3B] px-2.5 py-1 rounded-full text-[10px] font-bold font-sans uppercase shrink-0">
                        Claimed
                      </span>
                    ) : (
                      <button
                        onClick={() => onClaimReward(ch.id)}
                        className="bg-[#064E3B] text-[#FAF9F6] px-3.5 py-1 text-[11px] hover:bg-[#043327] rounded-full font-bold shrink-0 transition-colors cursor-pointer"
                      >
                        Claim Reward
                      </button>
                    )}
                  </div>

                  {/* Range Progress meter */}
                  <div className="mt-4">
                    <div className="flex justify-between items-center text-[10px] text-stone-500 font-bold mb-1">
                      <span>Progress: {ch.currentValue} / {ch.targetValue} {ch.unit}</span>
                      <span>{Math.round(progressRatio)}%</span>
                    </div>
                    <div className="w-full bg-[#EAE6DF]/65 rounded-full h-2 relative overflow-hidden border border-[#064E3B]/10">
                      <div className="bg-[#064E3B] h-2 rounded-full transition-all duration-500" style={{ width: `${progressRatio}%` }}></div>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-stone-200/30 flex justify-between items-center text-[10px] text-stone-500">
                    <span className="flex items-center gap-1 font-bold">
                      <Award className="w-3.5 h-3.5 text-amber-500" />
                      XP Reward: <strong className="text-amber-700">+{ch.xpReward} XP</strong>
                    </span>
                    <span>Badge Tag: <strong className="text-stone-600">{ch.badge}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Circular Carbon Offset calculator */}
        <div className="lg:col-span-5 bg-[#FCFAF7] rounded-[24px] p-6 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="w-4 h-4 text-[#064E3B]" />
              <h3 className="font-serif italic font-bold text-[#064E3B] text-lg">Carbon Savings Calculator</h3>
            </div>
            <p className="text-xs text-stone-500 font-sans leading-relaxed">
              Estimate your personal resource preservation by opting for premium second-life goods over brand-new mass manufacture.
            </p>

            {/* Selector */}
            <div className="mt-6 space-y-3">
              <div>
                <label className="text-[10px] font-sans font-bold text-stone-500 uppercase tracking-widest block mb-1">Product category</label>
                <select
                  value={calcCategory}
                  onChange={(e) => setCalcCategory(e.target.value)}
                  className="w-full bg-[#FAF9F6] border-2 border-[#064E3B]/20 rounded-xl px-3 py-2.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
                >
                  {['Electronics', 'Furniture', 'Fashion', 'Books', 'Sports'].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-sans font-bold text-stone-500 uppercase tracking-widest block mb-1">Quantity diverted</label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={calcQuantity}
                  onChange={(e) => setCalcQuantity(Number(e.target.value))}
                  className="w-full bg-[#FAF9F6] border-2 border-[#064E3B]/20 rounded-xl px-3 py-2.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
                />
              </div>
            </div>
          </div>

          {/* Render circular results */}
          <div className="p-4 bg-[#064E3B]/10 rounded-2xl border border-[#064E3B]/20 mt-6 space-y-3">
            <h4 className="text-[11px] font-bold text-[#064E3B] uppercase tracking-wide">Estimated Savings index</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-stone-500">Water preserved:</span>
                <strong className="text-[#064E3B] font-bold">{calcResult.water.toLocaleString()} Liters</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">CO2 emissions avoided:</span>
                <strong className="text-[#064E3B] font-bold">{calcResult.co2} kg CO₂</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Raw materials conserved:</span>
                <strong className="text-orange-700 font-bold">{calcResult.waste.toFixed(1)} kg</strong>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Gamification Badges Section */}
      <div className="bg-[#FCFAF7] rounded-[24px] p-6 border-2 border-[#064E3B] shadow-[4px_4px_0px_0px_rgba(6,78,59,1)] space-y-4">
        <div>
          <h3 className="font-serif italic font-bold text-lg text-[#064E3B]">Collected Circular Achievement Badges</h3>
          <p className="text-xs text-stone-500 font-sans mt-0.5 font-medium">Badges are verified dynamically upon successful swap requests and circular trades.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {allAchievements.map((badge, idx) => {
            const Icon = badge.icon;
            const isOwned = userStats.badges.includes(badge.name);
            return (
              <div
                key={idx}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center text-center justify-between transition-all ${
                  isOwned ? badge.color + ' border-[#064E3B] shadow-[2px_2px_0px_0px_rgba(6,78,59,1)]' : 'bg-[#EAE6DF]/30 text-stone-400 border-stone-300 opacity-60'
                }`}
              >
                <div className="p-3 rounded-xl bg-[#FAF9F6] shadow-sm flex items-center justify-center mb-3 border border-[#064E3B]/10">
                  <Icon className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-stone-800 leading-tight">{badge.name}</h4>
                  <p className="text-[10px] text-stone-500 leading-normal mt-1 max-w-[120px] font-sans mx-auto font-medium">
                    {badge.desc}
                  </p>
                </div>
                <span className="text-[8px] uppercase tracking-wider font-bold mt-4 font-mono text-stone-500">
                  {isOwned ? '✓ Verified ' : '🔒 Locked'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
