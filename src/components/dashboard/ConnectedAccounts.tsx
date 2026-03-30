import { useState, useEffect } from "react";
import { MessageSquare, Instagram, Facebook, Link2, Check, Loader2, Globe } from "lucide-react";
import { supabase } from "@/lib/supabase";

const PLATFORMS = [
  { id: 'whatsapp', name: 'WhatsApp', icon: MessageSquare, color: 'text-green-500', bg: 'bg-green-50' },
  { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'text-pink-500', bg: 'bg-pink-50' },
  { id: 'facebook', name: 'Facebook', icon: Facebook, color: 'text-blue-600', bg: 'bg-blue-50' },
];

export default function ConnectedAccounts() {
  const [connections, setConnections] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchConnections();
  }, []);

  const fetchConnections = async () => {
    const { data } = await supabase.from('connected_accounts').select('*');
    if (data) {
      const connMap: Record<string, boolean> = {};
      data.forEach(c => { if (c.status === 'connected') connMap[c.platform] = true; });
      setConnections(connMap);
    }
  };

  const handleToggle = async (platform: string) => {
    setLoading(prev => ({ ...prev, [platform]: true }));
    try {
      const isConnected = connections[platform];
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      if (isConnected) {
        await supabase.from('connected_accounts').delete().eq('platform', platform);
      } else {
        await supabase.from('connected_accounts').insert([{
          user_id: user.id,
          platform,
          status: 'connected'
        }]);
      }
      setConnections(prev => ({ ...prev, [platform]: !isConnected }));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(prev => ({ ...prev, [platform]: false }));
    }
  };

  return (
    <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-slate-200/20">
       <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Connected Accounts</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Bridging External Platforms</p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-primary">
             <Link2 className="w-5 h-5" />
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLATFORMS.map(p => {
             const Icon = p.icon;
             const isConnected = connections[p.id];
             return (
                <div key={p.id} className="p-6 bg-slate-50 rounded-[2rem] border border-transparent hover:border-primary/10 transition-all group">
                   <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 ${p.bg} ${p.color} rounded-2xl flex items-center justify-center shadow-sm`}>
                         <Icon className="w-6 h-6" />
                      </div>
                      <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${isConnected ? "bg-green-100 text-green-600" : "bg-slate-200 text-slate-400"}`}>
                        {isConnected ? "Active" : "Ready"}
                      </div>
                   </div>
                   <h4 className="text-sm font-black text-slate-900 mb-6">{p.name} Automation</h4>
                   <button 
                    onClick={() => handleToggle(p.id)}
                    disabled={loading[p.id]}
                    className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      isConnected 
                      ? "bg-white text-red-500 border border-red-100 hover:bg-red-50 shadow-sm" 
                      : "bg-slate-900 text-white hover:bg-slate-800 shadow-xl"
                    }`}
                   >
                      {loading[p.id] ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : isConnected ? "Disconnect" : "Connect Account"}
                   </button>
                </div>
             )
          })}
       </div>
    </div>
  );
}
