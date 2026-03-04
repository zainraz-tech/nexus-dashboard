import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Search, Home, PieChart, TrendingUp, Calendar, Copy, MessageSquare, List, Send } from 'lucide-react';

// Dummy Data for the Charts
const performanceData = [
  { name: 'Jan', actual: 4000, potential: 2400 },
  { name: 'Feb', actual: 3000, potential: 1398 },
  { name: 'Mar', actual: 2000, potential: 9800 },
  { name: 'Apr', actual: 2780, potential: 3908 },
  { name: 'May', actual: 1890, potential: 4800 },
  { name: 'Jun', actual: 2390, potential: 3800 },
  { name: 'Jul', actual: 3490, potential: 4300 },
];

const App = () => {
  const [activeTab, setActiveTab] = useState('portfolio');

  return (
    <div className="flex h-screen bg-[#F0F2F5] text-slate-800 font-sans p-4 gap-4 overflow-hidden">
      
      {/* SIDEBAR */}
      <nav className="w-20 bg-white rounded-[32px] flex flex-col items-center py-8 shadow-sm border border-white/50">
        <div className="mb-12"><div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white font-bold text-2xl italic">N</div></div>
        <div className="flex flex-col gap-8 flex-1">
          <NavItem icon={<Home size={24}/>} active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
          <NavItem icon={<PieChart size={24}/>} active={activeTab === 'portfolio'} onClick={() => setActiveTab('portfolio')} />
          <NavItem icon={<TrendingUp size={24}/>} />
          <NavItem icon={<Calendar size={24}/>} />
          <NavItem icon={<Copy size={24}/>} />
          <NavItem icon={<MessageSquare size={24}/>} />
        </div>
        <div className="mt-auto"><List size={24} className="text-slate-400" /></div>
      </nav>

      {/* AI PANEL (LEFT) */}
      <aside className="w-[380px] bg-white rounded-[32px] p-6 flex flex-col shadow-sm border border-white/50 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-10">
           <img src="https://ui-avatars.com/api/?name=Marco+Kingston&background=random" className="w-10 h-10 rounded-full" alt="profile" />
           <div>
             <h4 className="text-sm font-bold">Marco Kingston</h4>
             <p className="text-xs text-slate-400">marco.king@gmail.com</p>
           </div>
        </div>

        <div className="flex-1 flex flex-col items-center text-center">
          <div className="orb-container mb-6">
            <div className="orb-glow"></div>
            <div className="orb-inner"></div>
          </div>
          <p className="text-slate-400 text-sm">Good morning, Marco!</p>
          <h2 className="text-2xl font-semibold mt-1">What do you want to know?</h2>

          <div className="mt-8 bg-slate-50 rounded-2xl p-4 text-left border border-slate-100 w-full">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-indigo-600 flex items-center gap-1">✨ AI Summary</span>
              <span className="text-slate-300 text-xs">✕</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">During the last 24 hours, your portfolio experienced moderate volatility. Risk-exposed assets showed increased activity...</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4 w-full">
             <div className="p-3 bg-white border border-slate-100 rounded-xl text-left">
                <span className="text-[10px] bg-red-50 text-red-500 px-2 py-0.5 rounded-md">Pending</span>
                <div className="text-xl font-bold mt-1">7</div>
                <div className="text-[10px] text-slate-400 uppercase">Unconfirmed</div>
             </div>
             <div className="p-3 bg-white border border-slate-100 rounded-xl text-left">
                <span className="text-[10px] bg-green-50 text-green-500 px-2 py-0.5 rounded-md">Claimed</span>
                <div className="text-xl font-bold mt-1">25</div>
                <div className="text-[10px] text-slate-400 uppercase">Rewards</div>
             </div>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-50 relative">
          <input type="text" placeholder="Ask about selected data..." className="w-full bg-slate-50 rounded-xl py-3 px-4 pr-12 text-sm outline-none focus:ring-2 ring-indigo-100 transition-all" />
          <button className="absolute right-2 bottom-6 p-1.5 bg-green-400 text-white rounded-lg"><Send size={14}/></button>
        </div>
      </aside>

      {/* MAIN DASHBOARD */}
      <main className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <header className="flex justify-between items-center mb-6 px-4">
          <h1 className="text-3xl font-semibold">Overview</h1>
          <div className="relative w-64">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input type="text" placeholder="Search" className="w-full bg-white border-none rounded-2xl py-2.5 pl-10 pr-4 shadow-sm" />
          </div>
        </header>

        {/* CHART SECTION */}
        <section className="bg-white rounded-[32px] p-8 shadow-sm mb-6">
          <div className="flex justify-between items-end mb-8">
             <div>
               <p className="text-slate-400 text-sm font-medium">Portfolio Performance</p>
               <h2 className="text-4xl font-bold mt-1">$128,4K <span className="text-green-500 text-sm font-normal">▴ 14.6%</span></h2>
             </div>
             <div className="flex bg-slate-100 rounded-lg p-1 text-xs font-bold text-slate-500">
               <button className="px-4 py-1.5 rounded-md">1W</button>
               <button className="px-4 py-1.5 bg-white shadow-sm rounded-md text-slate-800">1M</button>
               <button className="px-4 py-1.5 rounded-md">3M</button>
             </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip />
                <Area type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* BOTTOM GRID */}
        <div className="grid grid-cols-2 gap-6 pb-6">
          <div className="bg-white rounded-[32px] p-6 shadow-sm">
             <h3 className="font-bold mb-4">Portfolio Breakdown</h3>
             <StatRow label="Risk Asset Exposure" val="$12,480" change="25.6%" color="orange" />
             <StatRow label="Total Value Staked" val="$8,960" change="10.9%" color="red" down />
             <StatRow label="Stable Reserve Balance" val="$5,420" change="12.3%" color="indigo" />
          </div>
          <div className="bg-white rounded-[32px] p-6 shadow-sm flex flex-col justify-between">
             <h3 className="font-bold">Balance Distribution</h3>
             <div className="flex items-center gap-6">
               <h4 className="text-4xl font-bold">$12,8K</h4>
               <div className="w-24 h-16 bg-orange-400 rounded-2xl shadow-lg shadow-orange-200"></div>
             </div>
             <div className="w-full h-2 bg-slate-100 rounded-full mt-4 overflow-hidden flex">
                <div className="h-full bg-orange-400 w-3/4"></div>
                <div className="h-full bg-indigo-400 w-1/4"></div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Sub-components for cleaner code
const NavItem = ({ icon, active, onClick }) => (
  <div onClick={onClick} className={`p-3 rounded-2xl cursor-pointer transition-all ${active ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-110' : 'text-slate-400 hover:bg-slate-50'}`}>
    {icon}
  </div>
);

const StatRow = ({ label, val, change, color, down }) => (
  <div className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
    <div className="flex items-center gap-3">
      <div className={`w-1 h-10 rounded-full bg-${color}-400`}></div>
      <div>
        <p className="text-xs font-bold text-slate-800">{label}</p>
        <p className="text-[10px] text-slate-400">Volatile assets • Market sensitivity</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-bold">{val}</p>
      <p className={`text-[10px] font-bold ${down ? 'text-red-500' : 'text-green-500'}`}>{down ? '▾' : '▴'} {change}</p>
    </div>
  </div>
);

export default App;