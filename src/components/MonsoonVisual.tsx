import React, { useState } from 'react';
import { Play, Pause, Disc3, Volume2, CloudRain } from 'lucide-react';

export const MonsoonVisual: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="w-full h-full bg-[#090f1b] rounded-xl border border-white/10 p-4 sm:p-5 flex flex-col justify-between select-none text-[#f4f1ea]">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <CloudRain className="w-4 h-4 text-[#7eb2ff] shrink-0" />
          <span className="text-xs font-mono font-semibold text-[#f4f1ea] truncate">
            Monsoon 90s Café Player
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#7eb2ff]/12 border border-[#7eb2ff]/25 text-[11px] font-mono text-[#9ec5ff] shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7eb2ff] animate-pulse" />
          <span>React + Vite</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 my-3 items-center">
        <div className="sm:col-span-4 flex justify-center">
          <div className="w-24 h-24 rounded-xl bg-[#111a2d] text-[#f4f1ea] flex flex-col items-center justify-center p-2 border border-white/12 shadow-lg">
            <Disc3 className={`w-8 h-8 text-[#7eb2ff] mb-1 ${isPlaying ? 'animate-spin-slow' : ''}`} />
            <span className="text-[9px] font-mono text-[#8ea0bf] uppercase tracking-wider">
              Monsoon Mix
            </span>
          </div>
        </div>

        <div className="sm:col-span-8 flex flex-col justify-center space-y-2 min-w-0">
          <div>
            <div className="text-[10px] font-mono text-[#e89b6c] uppercase font-semibold tracking-wider">
              Now Playing
            </div>
            <h4 className="text-sm font-bold text-[#f4f1ea] truncate">
              Kolkata Rain &amp; 90s Cassette Mix
            </h4>
            <p className="text-xs text-[#a5b3cb] truncate">90s Bollywood &amp; Atmospheric Sounds</p>
          </div>

          <div className="flex items-end gap-1 h-6">
            {[45, 80, 100, 65, 90, 40, 95, 70, 85, 50, 90, 75, 55, 80].map((height, i) => (
              <div
                key={i}
                className="w-1.5 rounded-full transition-all duration-200 bg-gradient-to-t from-[#7eb2ff] to-[#e89b6c]"
                style={{
                  height: isPlaying ? `${height}%` : '25%',
                  opacity: isPlaying ? 0.9 : 0.35,
                }}
              />
            ))}
          </div>

          <div className="space-y-0.5">
            <div className="w-full bg-[#152036] h-1.5 rounded-full overflow-hidden border border-white/10">
              <div className="bg-gradient-to-r from-[#7eb2ff] to-[#e89b6c] h-full w-2/3 rounded-full" />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-[#8898b3]">
              <span>02:45</span>
              <span>04:12</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2.5 border-t border-white/10">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-7 h-7 rounded-lg bg-[#f4efe4] hover:bg-white text-[#0b111d] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
            aria-label={isPlaying ? 'Pause track' : 'Play track'}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            )}
          </button>
          <span className="text-xs font-mono text-[#b7c3d8]">
            {isPlaying ? 'Audio: Active' : 'Audio: Paused'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[#8898b3] text-xs font-mono">
          <Volume2 className="w-3.5 h-3.5 text-[#7eb2ff]" />
          <span>TypeScript Frontend</span>
        </div>
      </div>
    </div>
  );
};
