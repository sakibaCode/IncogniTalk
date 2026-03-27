import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Heart, ShieldAlert, Send, ArrowLeft } from 'lucide-react';
import { API_BASE_URL } from '../config';

const PREDEFINED_PROMPTS = [
  "What do you admire about this person?",
  "A moment they helped you",
  "Their best quality",
  "A song that reminds you of them",
];

const IDENTITIES = [
  "Someone from your class",
  "A close friend",
  "Someone who notices you",
  "A secret admirer"
];

const TRAITS = ["Kind", "Funny", "Supportive", "Calm", "Smart", "Energetic", "Creative", "Loyal"];

export default function PublicProfile() {
  const { username } = useParams();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    promptUsed: PREDEFINED_PROMPTS[0],
    content: '',
    senderHint: IDENTITIES[0],
    traits: []
  });
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE_URL}/users/${username}`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setUser(data);
      })
      .catch(console.error);
  }, [username]);

  const toggleTrait = (trait) => {
    setFormData(prev => {
      if (prev.traits.includes(trait)) {
        return { ...prev, traits: prev.traits.filter(t => t !== trait) };
      }
      if (prev.traits.length >= 3) return prev;
      return { ...prev, traits: [...prev.traits, trait] };
    });
  };

  const handleSubmit = async () => {
    if (!formData.content) return;
    setIsSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, recipientId: user.id })
      });
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.error || 'Something went wrong');
        if (data.suggestion) {
          setTimeout(() => setError(prev => prev + ' ' + data.suggestion), 100);
        }
      } else {
        setSuccess(true);
      }
    } catch (err) {
      setError('Failed to send message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user && !error) return <div className="min-h-screen flex items-center justify-center font-bold text-primary animate-pulse">Loading Profile...</div>;
  if (!user && error) return <div className="min-h-screen flex items-center justify-center font-medium text-textDark bg-white p-6 max-w-sm mx-auto my-auto rounded-2xl shadow-sm text-center border border-borderLight mt-24">{error}</div>;

  return (
    <div className="min-h-screen flex flex-col items-center pt-16 md:pt-24 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-6 md:mb-8 bg-white/80 p-6 rounded-[2rem] shadow-sm border border-borderLight backdrop-blur">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-background border-4 border-white shadow-sm rounded-full mx-auto mb-3 flex items-center justify-center overflow-hidden">
             <span className="text-2xl md:text-3xl font-bold uppercase text-primary">
               {username.charAt(0)}
             </span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold mb-1 text-textDark">Send vibes to @{username}</h1>
          <p className="text-green-600 text-[10px] md:text-xs font-bold flex items-center justify-center gap-1 uppercase tracking-wider">
            <ShieldAlert size={12} /> AI Moderation Active
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!success ? (
            <motion.div 
              key="form"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="box p-5 md:p-8 bg-white"
            >
              {step === 1 && (
                <div className="space-y-4 md:space-y-6">
                  <div>
                     <label className="block text-sm font-bold text-textDark mb-3">Choose a prompt</label>
                     <div className="flex flex-col gap-2">
                       {PREDEFINED_PROMPTS.map(p => (
                         <div 
                           key={p} 
                           onClick={() => setFormData({...formData, promptUsed: p})}
                           className={`p-3 md:p-4 rounded-xl border text-sm font-medium cursor-pointer transition-all ${formData.promptUsed === p ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-borderLight bg-background hover:bg-gray-100 text-textDark'}`}
                         >
                           {p}
                         </div>
                       ))}
                     </div>
                  </div>
                  <button onClick={() => setStep(2)} className="w-full bg-textDark text-white font-bold py-3.5 rounded-xl hover:bg-black transition-colors shadow-sm">
                    Next Step
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5 md:space-y-6">
                  <div className="flex items-center gap-2 border-b border-borderLight pb-3 md:pb-4 cursor-pointer" onClick={() => setStep(1)}>
                    <ArrowLeft size={16} className="text-textMuted"/>
                    <span className="text-sm font-bold text-textMuted hover:text-textDark transition-colors">Go Back</span>
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-bold text-primary mb-2 line-clamp-1">
                      {formData.promptUsed}
                    </label>
                    <textarea 
                      placeholder="Be kind and specific. Toxicity is automatically blocked..."
                      value={formData.content}
                      onChange={e => setFormData({...formData, content: e.target.value})}
                      className="w-full bg-background border border-borderLight rounded-xl p-3 md:p-4 text-textDark min-h-[100px] md:min-h-[120px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none text-sm"
                    />
                  </div>
                  
                  <div>
                     <label className="block text-xs md:text-sm font-bold text-textDark mb-2">Who are you? (Keep it mysterious)</label>
                     <select 
                       value={formData.senderHint}
                       onChange={e => setFormData({...formData, senderHint: e.target.value})}
                       className="w-full bg-background border border-borderLight rounded-xl p-2.5 md:p-3 text-textDark focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm font-medium"
                     >
                       {IDENTITIES.map(id => <option key={id} value={id}>{id}</option>)}
                     </select>
                  </div>

                  <div>
                     <label className="block text-xs md:text-sm font-bold text-textDark mb-2">Tag them (Max 3)</label>
                     <div className="flex flex-wrap gap-1.5 md:gap-2">
                       {TRAITS.map(t => (
                         <span 
                           key={t}
                           onClick={() => toggleTrait(t)}
                           className={`px-3 py-1.5 cursor-pointer rounded-full text-[10px] md:text-xs font-bold border transition-colors ${formData.traits.includes(t) ? 'bg-primary border-primary text-white shadow-sm' : 'bg-background border-borderLight hover:bg-gray-200 text-textMuted'}`}
                         >
                           {t}
                         </span>
                       ))}
                     </div>
                  </div>

                  {error && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs md:text-sm font-medium flex gap-2">
                      <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button 
                    onClick={handleSubmit} 
                    disabled={isSubmitting || !formData.content}
                    className="w-full bg-primary hover:bg-secondary text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                  >
                    {isSubmitting ? 'Filtering...' : 'Send Message'}
                    {!isSubmitting && <Send size={16} />}
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="success"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="box p-6 md:p-8 bg-white text-center flex flex-col items-center border border-green-200 shadow-lg"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-3 md:mb-4">
                <CheckCircle size={28} className="md:w-8 md:h-8" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold mb-2 text-textDark">Vibe Sent!</h2>
              <p className="text-sm md:text-base text-textMuted font-medium mb-5 md:mb-6">@{username} will be secretly smiling.</p>
              
              <a href="/" className="text-primary hover:text-secondary font-bold flex items-center gap-1 text-sm md:text-base bg-primary/5 px-4 py-2 rounded-lg">
                Get your own link <Heart size={14} className="fill-current" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
