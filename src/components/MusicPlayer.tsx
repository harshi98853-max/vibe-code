import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "SynthAI V1",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop",
    color: "#00ffff"
  },
  {
    id: 2,
    title: "Cyber Rush",
    artist: "NeuralBeatz",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "FlowState.ai",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&h=400&fit=crop",
    color: "#39ff14"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    skipNext();
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const skipPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
      setProgress(val);
    }
  };

  return (
    <div id="music-player-bar" className="h-full w-full grid grid-cols-3 items-center px-10">
      <audio
        ref={audioRef}
        id="audio-element"
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      {/* Left: Track Info */}
      <div id="track-info-section" className="flex items-center gap-4">
        <div 
          id="track-cover-container"
          className="w-12 h-12 bg-gradient-to-br from-panel to-black border border-accent-tertiary/50"
          style={{ imageRendering: 'pixelated' }}
        >
          <img id="track-cover-image" src={currentTrack.cover} alt="" className="w-full h-full object-cover opacity-60 mix-blend-screen" />
        </div>
        <div id="track-details">
          <div id="track-title" className="text-[14px] font-bold tracking-tight uppercase">{currentTrack.title}</div>
          <div id="track-status" className="text-[11px] opacity-60 uppercase font-mono tracking-widest">NOW PLAYING</div>
        </div>
      </div>

      {/* Center: Controls & Progress */}
      <div id="player-controls-section" className="flex flex-col items-center gap-3">
        <div id="playback-buttons" className="flex items-center gap-6">
          <button 
            id="prev-track-button"
            onClick={skipPrev} 
            className="text-[12px] font-bold text-accent-tertiary border border-accent-tertiary px-4 py-1 hover:bg-accent-tertiary hover:text-black transition-all"
          >
            PREV
          </button>
          
          <button 
            id="toggle-play-button"
            onClick={togglePlay}
            className="text-[12px] font-bold bg-accent-tertiary text-black px-6 py-1 hover:bg-white transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)]"
          >
            {isPlaying ? 'PAUSE' : 'PLAY'}
          </button>
          
          <button 
            id="next-track-button"
            onClick={skipNext} 
            className="text-[12px] font-bold text-accent-tertiary border border-accent-tertiary px-4 py-1 hover:bg-accent-tertiary hover:text-black transition-all"
          >
            NEXT
          </button>
        </div>

        <div id="playback-progress-container" className="w-full flex flex-col gap-1">
          <div id="progress-bar-rail" className="relative w-full h-1 bg-white/10 overflow-hidden">
            <div 
              id="progress-bar-fill"
              className="absolute left-0 top-0 h-full bg-accent-tertiary shadow-[0_0_10px_var(--color-accent-tertiary)] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
            <input
              id="progress-slider"
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleProgressChange}
              className="absolute inset-0 opacity-0 cursor-pointer z-10"
            />
          </div>
          <div id="playback-timestamps" className="flex justify-between text-[10px] opacity-50 font-mono">
            <span>01:42</span>
            <span>03:45</span>
          </div>
        </div>
      </div>

      {/* Right: Volume placeholder */}
      <div id="player-volume-section" className="flex justify-end items-center gap-6 h-full">
        <div id="volume-label" className="text-[10px] uppercase tracking-widest text-white/40">Volume</div>
        <div id="volume-rail" className="w-24 h-[2px] bg-white/10 relative">
          <div id="volume-fill" className="absolute left-0 top-0 h-full bg-accent-tertiary" style={{ width: '80%' }} />
        </div>
      </div>
    </div>
  );
};
