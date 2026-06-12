import React from 'react';
import { Leaf, Navigation as NaviIcon, MessageSquare, Award, Wrench, Menu, X, Bell, User, Flame } from 'lucide-react';
import { UserStats } from '../types';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userStats: UserStats;
}

export default function Navigation({ activeTab, setActiveTab, userStats }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [bellOpen, setBellOpen] = React.useState(false);

  const tabs = [
    { id: 'marketplace', label: 'Marketplace', icon: Leaf },
    { id: 'impact', label: 'Eco Impact', icon: Award },
    { id: 'repair', label: 'Repair Hub', icon: Wrench },
    { id: 'inbox', label: 'Messages', icon: MessageSquare }
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#F5F5F0]/85 backdrop-blur-xl border-b border-[#064E3B]/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('marketplace')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#064E3B] to-[#10b981] flex items-center justify-center text-white shadow-sm border border-[#064E3B]/10">
            <Leaf className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="font-serif italic font-bold text-2xl text-[#064E3B] tracking-tight">ReLoop</span>
            <p className="text-[10px] font-sans text-stone-500 font-medium leading-none">Give Things a Second Life</p>
          </div>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden md:flex items-center gap-1 bg-[#EAE6DF]/70 p-1.5 rounded-full border border-[#064E3B]/10">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#064E3B] text-white shadow-sm'
                    : 'text-stone-700 hover:text-[#064E3B] hover:bg-[#F5F5F0]'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Profile + Start Selling actions */}
        <div className="flex items-center gap-3">
          {/* XP & streak indicator */}
          <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 bg-amber-50 rounded-full border border-amber-200/60 text-amber-700 text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500 animate-bounce" />
            <span>{userStats.xp} XP</span>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setBellOpen(!bellOpen)}
              className="p-2 text-stone-700 hover:text-[#064E3B] bg-[#EAE6DF]/50 hover:bg-[#EAE6DF] rounded-full transition-all duration-300 relative cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>

            {bellOpen && (
              <div className="absolute right-0 mt-3 w-80 bg-[#FAF9F6] rounded-2xl shadow-xl border border-[#064E3B]/20 p-4 z-50">
                <div className="flex justify-between items-center pb-2 border-b border-[#064E3B]/10">
                  <h4 className="font-semibold text-[#064E3B] text-xs">Circular Notifications</h4>
                  <span className="text-[10px] text-stone-400 font-sans">2 unread</span>
                </div>
                <div className="space-y-3 mt-3">
                  <div className="flex gap-2.5 text-xs text-stone-600 cursor-pointer hover:bg-[#EAE6DF]/30 p-1.5 rounded-lg">
                    <div className="w-2 h-2 bg-[#064E3B] rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="font-medium text-stone-800">Recycling Achievement Unlocked!</p>
                      <p className="text-[11px] text-stone-500">You saved another 12kg of CO2 today.</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 text-xs text-stone-600 cursor-pointer hover:bg-[#EAE6DF]/30 p-1.5 rounded-lg">
                    <div className="w-2 h-2 bg-[#064E3B] rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="font-medium text-stone-800">New Swapper Message</p>
                      <p className="text-[11px] text-stone-500">Marcus Chen replied about Fujifilm camera.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User profile capsule with circular score */}
          <div className="hidden lg:flex items-center gap-2 pl-2 pr-4 py-1.5 bg-[#EAE6DF]/70 rounded-full border border-[#064E3B]/10">
            <img
              src={userStats.avatar}
              alt={userStats.name}
              className="w-8 h-8 rounded-full border border-[#064E3B]/20 object-cover"
            />
            <div className="text-left">
              <span className="block text-xs font-semibold text-stone-800 leading-tight">{userStats.name}</span>
              <span className="block text-[10px] text-[#064E3B] font-bold uppercase tracking-wider font-sans">
                {userStats.ecoRank}
              </span>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('sell')}
            className="hidden sm:block artistic-btn px-5 py-2.5 text-xs font-bold leading-none cursor-pointer text-white"
          >
            Start Selling
          </button>

          {/* Mobile menu icon */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-stone-700 hover:text-[#064E3B] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FCFAF7] border-t border-[#064E3B]/15 p-4 space-y-3 shadow-lg">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileOpen(false);
                }}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left text-sm font-bold transition-all ${
                  isActive ? 'bg-[#064E3B] text-white' : 'text-stone-700 hover:bg-[#EAE6DF]/40'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
          <div className="pt-3 border-t border-[#064E3B]/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setActiveTab('sell');
                setMobileOpen(false);
              }}
              className="w-full bg-[#064E3B] text-white text-center text-sm font-bold py-3 rounded-xl cursor-pointer"
            >
              Start Selling
            </button>
            <div className="flex items-center gap-2 p-2 bg-[#EAE6DF]/30 rounded-xl">
              <img src={userStats.avatar} alt="Avatar" className="w-9 h-9 rounded-full object-cover" />
              <div>
                <span className="block text-xs font-bold text-stone-800">{userStats.name}</span>
                <span className="block text-[10px] text-[#064E3B] font-bold font-sans tracking-wide">
                  Rank: {userStats.ecoRank}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
