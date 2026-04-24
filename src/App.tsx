import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Activity, Gamepad2, Info, Monitor, Wifi } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <div id="app-root" className="flex flex-col h-screen w-full bg-bg text-text-main font-mono overflow-hidden selection:bg-accent-primary selection:text-black">
      <div id="ui-scanline" className="scanline" />

      {/* Header */}
      <header id="main-header" className="h-[60px] border-b border-accent-primary/30 flex items-center justify-between px-10 bg-panel/80 backdrop-blur-sm z-50">
        <div id="brand-container" className="flex items-center gap-3">
          <div id="brand-icon" className="w-3 h-3 bg-accent-primary neon-border-primary" />
          <h1 id="brand-title" className="font-bold tracking-[0.3em] uppercase text-sm">
            NEON_SNAKE_OS <span className="text-accent-primary">V2.0</span>
          </h1>
        </div>
        
        <div id="system-stats-header" className="flex gap-10">
          <div id="stat-system" className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-white/40">System Status</span>
            <div className="flex items-center gap-2 text-[11px] text-accent-primary">
              <Activity size={10} /> OPTIMAL
            </div>
          </div>
          <div id="stat-neural" className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-white/40">Neural Sync</span>
            <div className="flex items-center gap-2 text-[11px] text-accent-tertiary">
              <Wifi size={10} /> CONNECTED
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main id="main-content-grid" className="flex-1 grid grid-cols-[280px_1fr_280px] gap-[2px] bg-accent-primary/10 overflow-hidden">
        {/* Left Side Panel */}
        <aside id="left-side-panel" className="bg-panel p-6 flex flex-col gap-8 overflow-y-auto geometric-panel">
          <section id="audio-db-section">
            <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-4 border-b border-white/10 pb-2">Audio Database</h3>
            <div id="track-list" className="space-y-4">
              <div id="track-item-1" className="p-3 border border-accent-tertiary/30 bg-accent-tertiary/5 cursor-pointer hover:bg-accent-tertiary/10 transition-colors">
                <div className="text-[12px] font-bold">01. NEURAL_PULSE.MP3</div>
                <div className="text-[10px] opacity-60">CYBER_DREAM_AI</div>
              </div>
              <div id="track-item-2" className="p-3 border border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
                <div className="text-[12px]">02. DATA_STREAM.MP3</div>
                <div className="text-[10px] opacity-60">SYNTH_CORE_9</div>
              </div>
              <div id="track-item-3" className="p-3 border border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
                <div className="text-[12px]">03. VOID_RUNNER.MP3</div>
                <div className="text-[10px] opacity-60">BIT_GHOST</div>
              </div>
            </div>
          </section>

          <section id="playback-info-section">
            <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-4 border-b border-white/10 pb-2">Playback Info</h3>
            <div id="playback-specs" className="p-4 border border-white/5 space-y-2 bg-black/20">
              <div className="text-[11px] flex justify-between"><span>Bitrate:</span> <span className="text-accent-tertiary">320kbps</span></div>
              <div className="text-[11px] flex justify-between"><span>Mode:</span> <span className="text-white/70">Surround 7.1</span></div>
              <div className="text-[11px] flex justify-between"><span>Visualizer:</span> <span className="text-accent-primary">Enabled</span></div>
            </div>
          </section>
        </aside>

        {/* Center Viewport */}
        <section id="center-viewport" className="bg-[#050508] relative flex flex-col items-center justify-center border-x border-accent-primary/20 overflow-hidden">
          <div id="game-scores-overlay" className="absolute top-10 flex gap-12 z-10">
            <div id="score-current-box" className="text-center">
              <span className="text-[10px] uppercase tracking-widest text-white/40">Current Score</span>
              <div className="text-2xl font-bold text-accent-primary neon-text-primary mt-1">
                {score.toString().padStart(6, '0')}
              </div>
            </div>
            <div id="score-high-box" className="text-center">
              <span className="text-[10px] uppercase tracking-widest text-white/40">Hi-Score</span>
              <div className="text-2xl font-bold text-accent-secondary neon-text-secondary mt-1">
                {highScore.toString().padStart(6, '0')}
              </div>
            </div>
          </div>

          <motion.div 
            id="game-canvas-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-shrink-0 z-0 scale-90 md:scale-100"
          >
            <SnakeGame onScoreUpdate={setScore} onHighScoreUpdate={setHighScore} />
          </motion.div>

          <div id="navigation-hint" className="absolute bottom-10 text-[10px] text-white/30 tracking-[0.2em] font-mono animate-pulse">
            USE [ARROW KEYS] TO NAVIGATE NEURAL SPACE
          </div>
        </section>

        {/* Right Side Panel */}
        <aside id="right-side-panel" className="bg-panel p-6 flex flex-col gap-8 overflow-y-auto geometric-panel">
          <section id="game-load-section">
            <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-4 border-b border-white/10 pb-2">Game Stats</h3>
            <div className="space-y-4">
              <div id="load-bar-container">
                <div className="text-[11px] flex justify-between mb-1"><span>Process Load</span> <span className="text-accent-primary italic">70%</span></div>
                <div id="load-bar-rail" className="h-1 w-full bg-white/10 overflow-hidden">
                  <div id="load-bar-fill" className="h-full bg-accent-primary shadow-[0_0_10px_#00ffaa]" style={{ width: '70%' }} />
                </div>
              </div>
              <div id="temp-bar-container">
                <div className="text-[11px] flex justify-between mb-1"><span>Neural Temp</span> <span className="text-accent-secondary italic">40%</span></div>
                <div id="temp-bar-rail" className="h-1 w-full bg-white/10 overflow-hidden">
                  <div id="temp-bar-fill" className="h-full bg-accent-secondary shadow-[0_0_10px_#ff00ff]" style={{ width: '40%' }} />
                </div>
              </div>
            </div>
          </section>

          <section id="rankings-section">
            <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-4 border-b border-white/10 pb-2">Global Rankings</h3>
            <div id="rankings-list" className="space-y-2 text-[11px]">
              <div id="rank-1" className="flex justify-between p-2 border border-white/5">
                <span className="opacity-50">1. USER_88</span>
                <span className="font-bold">9250</span>
              </div>
              <div id="rank-you" className="flex justify-between p-2 border border-accent-primary/20 bg-accent-primary/5 text-accent-primary">
                <span>2. YOU</span>
                <span className="font-bold">{score}</span>
              </div>
              <div id="rank-3" className="flex justify-between p-2 border border-white/5">
                <span className="opacity-50">3. GHOST_X</span>
                <span className="font-bold">1100</span>
              </div>
            </div>
          </section>

          <section id="display-mode-section" className="mt-auto">
            <div id="display-mode-box" className="p-4 border border-white/5 flex items-center gap-4 bg-black/40">
              <Monitor size={16} className="text-accent-tertiary" />
              <div>
                <div className="text-[10px] opacity-40">DISPLAY_MODE</div>
                <div className="text-[11px] font-bold">CRT_SCAN_01</div>
              </div>
            </div>
          </section>
        </aside>
      </main>

      {/* Footer Music Controls */}
      <footer id="app-footer-controls" className="h-[120px] bg-panel border-t border-accent-tertiary/30 z-50">
        <MusicPlayer />
      </footer>
    </div>
  );
}
