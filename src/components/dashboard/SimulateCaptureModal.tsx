import { useState } from "react";
import { X, Loader2, Check, Zap, MessageCircle } from "lucide-react";

interface SimulateCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function SimulateCaptureModal({ isOpen, onClose, onSuccess }: SimulateCaptureModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "Alex Rivera",
    email: "",
    platform: "whatsapp",
    message: "I'm interested in the enterprise plan for my team of 50. Can we schedule a demo?",
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/leads/capture", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => {
          onSuccess();
          onClose();
          setSuccess(false);
          setFormData({ name: "Alex Rivera", email: "", platform: "whatsapp", message: "I'm interested in the enterprise plan for my team of 50. Can we schedule a demo?" });
        }, 2000);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      console.error("Capture Error:", error);
      alert("Failed to capture lead simulation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-xl bg-white rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Simulated Lead Capture</h2>
              <p className="text-sm font-medium text-slate-400">Mocking data from an external message.</p>
            </div>
            <button onClick={onClose} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Simulated Platform</label>
              <select 
                className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none appearance-none"
                value={formData.platform}
                onChange={(e) => setFormData({...formData, platform: e.target.value})}
              >
                <option value="whatsapp">WhatsApp Business</option>
                <option value="instagram">Instagram Direct</option>
                <option value="facebook">Facebook Messenger</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mock Lead Name</label>
              <input 
                required
                type="text" 
                className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Captured Message Content</label>
              <textarea 
                required
                className="w-full h-32 p-6 bg-slate-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none resize-none"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <div className="pt-6">
              <button 
                type="submit" 
                disabled={loading || success}
                className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-sm shadow-xl hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : success ? <Check className="w-5 h-5" /> : <Zap className="w-5 h-5 text-yellow-400" />}
                {success ? "Lead & Workflow Created!" : loading ? "AI is processing..." : "Trigger AI Workflow"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
