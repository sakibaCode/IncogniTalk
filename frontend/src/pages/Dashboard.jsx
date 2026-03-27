import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';
import { ShieldCheck, Heart, Share2, Copy, TrendingUp, LayoutDashboard, Settings, UserCircle, MessageSquare, Menu, X, Activity } from 'lucide-react';
import { API_BASE_URL, APP_URL } from '../config';

export default function Dashboard() {
  const { username } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState({ messages: [], traits: {}, totalMessages: 0, positivityScore: 0 });
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE_URL}/users/${username}/dashboard`)
      .then(res => res.json())
      .then(json => {
        if (!json.error) setData(json);
      })
      .finally(() => setLoading(false));
  }, [username]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${APP_URL}/${username}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-primary animate-pulse bg-white/50 backdrop-blur">Loading Insights...</div>;

  const chartData = Object.keys(data.traits || {}).map(key => ({
    name: key,
    count: data.traits[key]
  })).sort((a,b) => b.count - a.count).slice(0, 5);

  const topTrait = chartData.length > 0 ? chartData[0].name : "Mysterious";

  return (
    <div className="min-h-screen pb-12">
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur border-b border-borderLight h-16 flex items-center justify-between px-4 md:px-6 z-50 shadow-sm">
        <div className="flex items-center gap-2 text-primary font-bold text-lg md:text-xl tracking-tight">
          <ShieldCheck className="text-primary hidden sm:block" />
          IncogniTalk
        </div>
        
        {/* Mobile menu toggle */}
        <button className="md:hidden text-textDark p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
               <input type="text" placeholder="Search insights..." className="w-full bg-background border border-borderLight rounded-full py-1.5 px-4 text-sm text-textDark focus:outline-none focus:border-primary" />
            </div>
        </div>
        
        <div className="hidden md:flex items-center gap-4">
           <Heart className="text-textMuted cursor-pointer hover:text-primary transition-colors hover:fill-primary/20" size={20} />
           <UserCircle className="text-textMuted cursor-pointer hover:text-textDark" size={20} />
           <button onClick={() => navigate('/')} className="bg-primary/10 hover:bg-primary text-primary hover:text-white px-4 py-1.5 rounded-md text-sm font-bold transition-colors">
             Log out
           </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 w-full bg-white border-b border-borderLight shadow-lg z-40 p-4 md:hidden flex flex-col gap-3">
          <div className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-lg font-bold text-sm cursor-pointer border border-primary/20">
             <LayoutDashboard size={18} /> Dashboard Overview
          </div>
          <div className="flex items-center gap-3 px-3 py-2 text-textDark hover:bg-background rounded-lg font-medium text-sm cursor-pointer transition-colors">
            <MessageSquare size={18} className="text-textMuted" /> Inbox
          </div>
          <button onClick={() => navigate('/')} className="w-full mt-2 bg-textDark text-white px-4 py-2 rounded-lg text-sm font-bold">
            Log out
          </button>
        </div>
      )}

      <div className="pt-20 md:pt-24 max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-6 items-start relative z-10">
        
        {/* Sidebar (Hidden on mobile) */}
        <div className="w-64 shrink-0 hidden md:block space-y-2 sticky top-24">
           <div className="box p-4 bg-white/90 backdrop-blur flex flex-col gap-1 border-white/40">
             <div className="flex items-center gap-3 px-3 py-2 bg-primary text-white rounded-lg font-bold text-sm cursor-pointer shadow-sm">
               <LayoutDashboard size={18} /> Dashboard
             </div>
             <div className="flex items-center gap-3 px-3 py-2 text-textMuted hover:bg-background hover:text-textDark rounded-lg font-bold text-sm cursor-pointer transition-colors">
               <MessageSquare size={18} /> All Messages
             </div>
             <div className="flex items-center gap-3 px-3 py-2 text-textMuted hover:bg-background hover:text-textDark rounded-lg font-bold text-sm cursor-pointer transition-colors">
               <Settings size={18} /> Settings
             </div>
           </div>
           
           <div className="box p-5 bg-white/90 backdrop-blur mt-4 border border-white/50 text-center">
              <h3 className="text-xs font-bold text-textMuted uppercase tracking-wider mb-2">Grow Your Inbox</h3>
              <p className="text-xs text-textDark font-medium mb-4 leading-relaxed">Post your link on your IG or FB story to receive hype.</p>
              <button 
                onClick={handleCopyLink}
                className="w-full bg-primary hover:bg-secondary py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all text-white shadow-md shadow-primary/20"
              >
                {copied ? <span className="text-green-300 drop-shadow-sm">Link Copied!</span> : <><Copy size={14}/> Copy Share Link</>}
              </button>
           </div>
        </div>

        {/* Mobile Share Card (Visible only on mobile) */}
        <div className="w-full mt-4 md:hidden box p-4 bg-white border border-borderLight shadow-sm flex items-center justify-between">
           <div>
             <h3 className="font-bold text-sm text-textDark">Share your link</h3>
             <p className="text-xs text-textMuted">Post on your story for anonymous messages.</p>
           </div>
           <button 
             onClick={handleCopyLink}
             className="bg-primary hover:bg-secondary px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all text-white shadow-sm shrink-0 ml-2"
           >
             {copied ? <span className="text-green-300">Copied!</span> : <><Copy size={14}/> Copy</>}
           </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 w-full space-y-4 md:space-y-6">
          
          <div className="box p-5 md:p-8 bg-white/95 backdrop-blur flex items-center gap-4 md:gap-6 border-white/50 shadow-md">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/10 flex items-center justify-center font-black text-3xl md:text-4xl text-primary border-4 border-white shadow-sm shrink-0">
              {username.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <h1 className="text-xl md:text-2xl font-bold text-textDark flex items-center gap-2 flex-wrap">
                <span className="truncate">@{username}</span>
                <span className="bg-green-100 text-green-700 text-[9px] md:text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold shrink-0 shadow-sm border border-green-200">Safe Active</span>
              </h1>
              <p className="text-xs md:text-sm font-medium text-textMuted mt-1 w-full truncate">Review your incoming appreciation and vibe insights.</p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
            <div className="box p-4 md:p-6 bg-white/95 backdrop-blur shadow-sm col-span-1">
              <div className="text-textMuted text-[10px] md:text-xs font-bold uppercase tracking-wider mb-2 md:mb-3 flex items-center justify-between">
                Positivity <Activity className="text-primary hidden sm:block" size={14} />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end gap-1 sm:gap-2">
                <span className="text-3xl md:text-4xl font-extrabold text-textDark">{data.positivityScore}%</span>
                <TrendingUp size={14} className="text-green-500 mb-1.5 hidden sm:block"/>
              </div>
            </div>

            <div className="box p-4 md:p-6 bg-white/95 backdrop-blur shadow-sm col-span-1">
               <div className="text-textMuted text-[10px] md:text-xs font-bold uppercase tracking-wider mb-2 md:mb-3 flex items-center justify-between">
                 Top Vibe <Heart className="text-primary hidden sm:block" size={14} />
               </div>
               <span className="text-xl md:text-3xl font-bold text-primary capitalize line-clamp-1">{topTrait}</span>
               <p className="text-[10px] md:text-xs text-textMuted mt-1 md:mt-1.5 font-medium hidden sm:block">Highest perceived trait</p>
            </div>

            <div className="box p-5 bg-white/95 backdrop-blur shadow-sm border border-borderLight col-span-2 md:col-span-1">
               <div className="text-textMuted text-[10px] md:text-xs font-bold uppercase tracking-wider mb-2 flex items-center">
                 Trait Distribution
               </div>
               <div className="h-16 w-full -ml-3">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={chartData}>
                      <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '11px', fontWeight: 'bold' }} />
                      <XAxis dataKey="name" hide />
                      <Bar dataKey="count" radius={[3, 3, 0, 0]} barSize={16}>
                        {chartData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={index === 0 ? '#8A151B' : '#d17d80'} />
                        ))}
                      </Bar>
                   </BarChart>
                 </ResponsiveContainer>
               </div>
            </div>
          </div>

          <div className="box bg-white/95 backdrop-blur overflow-hidden shadow-md">
             <div className="flex items-center justify-between p-4 md:p-5 border-b border-borderLight bg-background/50">
               <h2 className="text-xs md:text-sm font-bold text-textDark uppercase tracking-wider">Inbox</h2>
               <span className="text-[10px] md:text-xs font-bold text-white bg-textDark px-2 py-1 rounded-md shadow-sm">{data.messages.length} Messages</span>
             </div>
             
             {data.messages.length === 0 ? (
               <div className="p-10 md:p-14 text-center text-textMuted flex flex-col items-center bg-gray-50/50">
                 <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-borderLight mb-4">
                   <Share2 className="text-primary" size={24} />
                 </div>
                 <p className="text-sm md:text-base font-bold text-textDark mb-1">Your inbox is empty</p>
                 <p className="text-xs md:text-sm max-w-[200px] md:max-w-xs mx-auto">Share your link to let people tell you what they admire.</p>
               </div>
             ) : (
               <div className="divide-y divide-borderLight">
                 {data.messages.map((msg, i) => {
                   const traits = JSON.parse(msg.traits || '[]');
                   return (
                     <div key={msg.id} className="p-4 md:p-6 hover:bg-background/80 transition-colors">
                       <div className="flex justify-between items-start mb-2">
                         <div className="flex items-center gap-2 md:gap-3">
                           <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-[10px] md:text-xs shrink-0 border border-primary/20">
                             {(msg.sender_hint || "U")[0]}
                           </div>
                           <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                             <span className="text-xs md:text-sm font-bold text-textDark leading-tight">
                               {msg.sender_hint}
                             </span>
                             <span className="text-[9px] md:text-[10px] font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded-full mt-1 sm:mt-0 w-max border border-secondary/10">
                               {msg.prompt_used}
                             </span>
                           </div>
                         </div>
                         <span className="text-[10px] md:text-xs font-medium text-textMuted whitespace-nowrap pt-1">
                           {new Date(msg.created_at).toLocaleDateString()}
                         </span>
                       </div>
                       
                       <div className="pl-9 md:pl-11 pr-2">
                         <p className="text-sm md:text-[15px] text-textDark leading-relaxed mb-3">"{msg.content}"</p>
                         
                         {traits.length > 0 && (
                           <div className="flex flex-wrap gap-1.5 mt-2 pt-3 border-t border-dashed border-borderLight w-full">
                             {traits.map(t => (
                               <span key={t} className="text-[9px] md:text-[10px] uppercase font-bold text-primary/80 border border-primary/20 bg-background px-2.5 py-1 rounded-md">
                                 {t}
                               </span>
                             ))}
                           </div>
                         )}
                       </div>
                     </div>
                   )
                 })}
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
