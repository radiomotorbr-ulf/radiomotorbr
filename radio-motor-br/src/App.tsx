/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STREAM_URL = "https://stream.zeno.fm/rffcdqp3mcvtv";
const LOGO_URL = "https://lh3.googleusercontent.com/aida/ADBb0ug1RZReURKV6-UPi63MWCuCleXytD8VhlRTTGdZI-nE0jajce461JABzmHcBMo9kw9-8eq9YjUJuq5dXB7w_k9jfbke0ww31749YqzMlvLg47UTsbcbzWcXX4PidkrZdIkaKf3Q-ngxUHROPweO7W5bqp3KDMaeIJQYVfZmZrYmKBQr59ZHjc0Turi6ydjkmRAfBQC7oIGkjTtTIZZEYnYEeJGPn9WkBDrOKep_lMALes2cXWbR8GZsT3Z6nSp49PuIKlacy_XSLQ";

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        // Reload stream to get live content
        audioRef.current.load();
        audioRef.current.play().catch(err => console.error("Playback failed:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-surface-dim">
      {/* Background Texture/Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-container/5 blur-[120px] rounded-full pointer-events-none" />
      
      <main className="relative z-10 flex flex-col items-center gap-16 p-6 w-full max-w-md">
        {/* Logo Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full aspect-square max-w-[320px] relative group"
        >
          <div className="absolute inset-0 bg-primary-container/10 blur-2xl rounded-full scale-90 group-hover:scale-100 transition-transform duration-700" />
          <img 
            src={LOGO_URL} 
            alt="Radio Motor Br Logo" 
            className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_30px_rgba(255,215,0,0.2)]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Info Section */}
        <div className="text-center space-y-2">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-headline text-4xl md:text-5xl font-black tracking-tighter uppercase text-gradient-gold"
          >
            Radio Motor Br
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-2 text-on-surface-variant font-medium tracking-widest uppercase text-[10px]"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Ao Vivo • 24 Horas de Rock
          </motion.div>
        </div>

        {/* Control Section */}
        <div className="flex flex-col items-center gap-8 w-full">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={togglePlay}
            className="w-32 h-32 rounded-full metallic-glow flex items-center justify-center cursor-pointer relative group"
          >
            <AnimatePresence mode="wait">
              {isPlaying ? (
                <motion.div
                  key="pause"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                >
                  <Pause className="w-12 h-12 text-on-primary-container fill-on-primary-container" />
                </motion.div>
              ) : (
                <motion.div
                  key="play"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="ml-2"
                >
                  <Play className="w-12 h-12 text-on-primary-container fill-on-primary-container" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Volume & Extra Controls */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-morphism px-6 py-4 rounded-full flex items-center gap-4 w-full"
          >
            <button 
              onClick={toggleMute}
              className="text-on-surface hover:text-primary-container transition-colors"
            >
              {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="flex-1 h-1 bg-surface-container rounded-full appearance-none cursor-pointer accent-primary-container"
            />
            <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center">
              <Radio size={14} className={isPlaying ? "text-primary-container animate-pulse" : "text-on-surface-variant"} />
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer Metadata */}
      <footer className="absolute bottom-8 text-[10px] font-mono uppercase tracking-[0.3em] text-on-surface-variant/40">
        Chrome & Carbon Editorial • Est. 2026
      </footer>

      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef}
        src={STREAM_URL}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
}
