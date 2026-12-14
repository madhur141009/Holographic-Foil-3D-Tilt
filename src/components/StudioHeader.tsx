import React from 'react';
import { ArrowRight, Layers3 } from 'lucide-react';

export const StudioHeader: React.FC<{ onJump: (id: string) => void }> = ({ onJump }) => (
  <header className="fixed inset-x-0 top-0 z-50">
    <div className="h-[2px] w-full bg-gradient-to-r from-[#FF6B8B] via-[#FBBF24] to-[#8B7CFF]" />
    <div className="border-b border-white/[0.08] bg-[#0B090C]/78 shadow-[0_15px_40px_-25px_rgba(0,0,0,0.9)] backdrop-blur-2xl backdrop-saturate-150">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-7">
        <button
          type="button"
          onClick={() => onJump('top')}
          className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 transition-colors hover:border-white/25"
        >
          <span className="relative flex h-2 w-2">
            <span className="foil-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B8B]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6B8B]" />
          </span>
          <span className="font-tech whitespace-nowrap text-[10px] uppercase tracking-[0.18em] text-[#F5F2EF] sm:text-[11px]">
            STUDY 07 <span className="hidden text-white/40 sm:inline">//</span>{' '}
            <span className="hidden text-white/65 sm:inline">HOLOGRAPHIC FOIL</span>
          </span>
        </button>

        <nav aria-label="Sections" className="hidden items-center gap-6 font-tech text-[10.5px] uppercase tracking-[0.16em] text-white/55 sm:flex">
          <button type="button" onClick={() => onJump('showcase')} className="transition-colors hover:text-white">The cards</button>
          <button type="button" onClick={() => onJump('layers')} className="transition-colors hover:text-white">The foil</button>
        </nav>

        <button
          type="button"
          onClick={() => onJump('showcase')}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2EF] px-3 py-1.5 font-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0D0A0B] transition-transform hover:scale-[1.03] active:scale-95 sm:px-3.5 sm:py-2"
        >
          Try the tilt <ArrowRight className="h-3.5 w-3.5 text-[#FF6B8B]" />
        </button>
      </div>
    </div>
  </header>
);

export const Footer: React.FC = () => (
  <footer className="border-t border-white/[0.07] py-7">
    <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-3 px-4 font-tech text-[9.5px] uppercase tracking-[0.16em] text-white/45 sm:flex-row sm:items-center sm:px-7">
      <div className="flex items-center gap-2">
        <Layers3 className="h-3.5 w-3.5 text-[#FF6B8B]" />
        <span>Capability archive // Effect 07 — Holographic foil & 3D tilt</span>
      </div>
      <span>CSS light field · pointer tilt · physical laminate</span>
    </div>
  </footer>
);