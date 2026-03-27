import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { API_BASE_URL, APP_URL } from '../config';

export default function LandingPage() {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleJoin = async (e) => {
    e.preventDefault();
    if (!username) return;
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password: 'dummy_password' })
      });
      navigate(`/${username}/dashboard`);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Navbar mockup for aesthetic */}
      <div className="fixed top-0 left-0 w-full bg-white border-b border-borderLight px-4 md:px-6 py-4 flex justify-between items-center z-50 shadow-sm">
        <div className="flex items-center gap-2 text-primary font-bold text-lg md:text-xl tracking-tight">
          <ShieldCheck className="text-primary" />
          <span className="hidden sm:inline">IncogniTalk</span>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
           <button className="text-textDark font-medium hover:text-primary transition-colors text-sm md:text-base">Login</button>
           <button className="bg-primary hover:bg-secondary text-white px-3 py-1.5 md:px-4 md:py-2 rounded-lg font-medium transition-colors text-sm md:text-base">Sign up</button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full mt-24 md:mt-20"
      >
        <div className="text-center mb-6 md:mb-8">
          <span className="inline-flex px-3 py-1 mb-4 text-xs font-bold text-primary bg-primary/10 border border-primary/20 rounded-full items-center gap-1 justify-center w-max mx-auto shadow-sm">
            <Sparkles size={12} /> Positive vibes only
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3 md:mb-4 tracking-tight leading-tight text-textDark">
            Stop the tracking.<br/>
            <span className="text-primary tracking-normal">
              Start the hype.
            </span>
          </h1>
          <p className="text-textMuted text-base md:text-lg px-2">
            Share what you admire about your friends, secretly. We filter out the toxic noise.
          </p>
        </div>

        <form onSubmit={handleJoin} className="box p-6 md:p-8 bg-white/95 backdrop-blur shadow-xl relative z-10 w-full box-border border-borderLight mx-auto flex flex-col items-center">
          <div className="flex flex-col gap-4 w-full">
            <div>
              <label className="block text-sm font-bold text-textDark mb-2" htmlFor="username">
                Claim your link
              </label>
              <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center">
                {/* On mobile, domain sits above input visually or we simplify it */}
                <input
                  id="username"
                  type="text"
                  placeholder="yourname"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                  className="w-full bg-background border border-borderLight rounded-xl py-3 pl-4 pr-4 sm:pl-[125px] text-textDark placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium text-sm"
                />
                <span className="hidden sm:block absolute left-4 text-textMuted font-medium text-sm pointer-events-none select-none">
                  {new URL(APP_URL).hostname.replace('www.', '')}/
                </span>
                <span className="block sm:hidden text-xs text-textMuted mt-1 ml-1">
                  Your link: {new URL(APP_URL).hostname}/{username || 'username'}
                </span>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading || !username}
              className="mt-2 w-full bg-primary hover:bg-secondary text-white font-bold py-3 md:py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 group/btn disabled:opacity-70 disabled:cursor-not-allowed shadow-md"
            >
              {isLoading ? 'Creating...' : 'Get my link'}
              {!isLoading && <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />}
            </button>
          </div>
        </form>
        
        <div className="mt-8 text-center text-xs md:text-sm font-medium text-textMuted bg-white/60 p-3 rounded-xl backdrop-blur-sm border border-borderLight">
          Already have an account? Just type your username above to login.
        </div>
      </motion.div>
    </div>
  );
}
