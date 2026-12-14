import React, { useCallback, useRef } from 'react';
import { ArrowUpRight, Contact, Nfc, Orbit, Sparkles } from 'lucide-react';
import type { CardFormat, FoilPalette } from '../data/foilData';

interface FoilCardProps {
  format: CardFormat;
  palette: FoilPalette;
  intensity: number;
  tiltStrength: number;
  featured?: boolean;
  reducedMotion?: boolean;
  onSelect?: (format: CardFormat) => void;
  className?: string;
}

type CardStyle = React.CSSProperties & {
  '--foil-a': string;
  '--foil-b': string;
  '--foil-c': string;
  '--foil-strength': number;
  '--tilt-x': string;
  '--tilt-y': string;
  '--glare-x': string;
  '--glare-y': string;
  '--foil-angle': string;
  '--card-base': string;
  '--card-base-alt': string;
  '--card-accent': string;
  '--card-ink': string;
  '--card-muted': string;
};

/** Pointer-tracked physical tilt + multi-layer CSS-only holographic foil. */
export const FoilCard: React.FC<FoilCardProps> = ({
  format,
  palette,
  intensity,
  tiltStrength,
  featured = false,
  reducedMotion = false,
  onSelect,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const pressed = useRef(false);
  const touchHold = useRef(false);
  const touchTimer = useRef<number | null>(null);

  const writePointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = ref.current;
      if (!el || reducedMotion) return;
      const r = el.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (clientX - r.left) / Math.max(1, r.width)));
      const y = Math.min(1, Math.max(0, (clientY - r.top) / Math.max(1, r.height)));
      const tx = (0.5 - y) * tiltStrength;
      const ty = (x - 0.5) * tiltStrength;
      const angle = Math.atan2(y - 0.5, x - 0.5) * (180 / Math.PI) + 125;
      el.style.setProperty('--glare-x', `${(x * 100).toFixed(2)}%`);
      el.style.setProperty('--glare-y', `${(y * 100).toFixed(2)}%`);
      el.style.setProperty('--tilt-x', `${tx.toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${ty.toFixed(2)}deg`);
      el.style.setProperty('--foil-angle', `${angle.toFixed(2)}deg`);
      el.dataset.active = 'true';
    },
    [reducedMotion, tiltStrength]
  );

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    writePointer(e.clientX, e.clientY);
  };

  const resetPointer = () => {
    const el = ref.current;
    if (!el) return;
    touchHold.current = false;
    el.dataset.active = 'false';
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--glare-x', '50%');
    el.style.setProperty('--glare-y', '35%');
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') return;
    pressed.current = true;
    writePointer(e.clientX, e.clientY);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pressed.current) return;
    pressed.current = false;
    // Hold the foil reveal briefly on touch instead of requiring a hover.
    if (e.pointerType === 'touch') {
      touchHold.current = true;
      if (touchTimer.current !== null) window.clearTimeout(touchTimer.current);
      touchTimer.current = window.setTimeout(() => {
        touchTimer.current = null;
        resetPointer();
      }, 680);
    }
  };

  const style: CardStyle = {
    '--foil-a': palette.foilA,
    '--foil-b': palette.foilB,
    '--foil-c': palette.foilC,
    '--foil-strength': intensity,
    '--tilt-x': '0deg',
    '--tilt-y': '0deg',
    '--glare-x': '50%',
    '--glare-y': '35%',
    '--foil-angle': '120deg',
    '--card-base': palette.base,
    '--card-base-alt': palette.baseAlt,
    '--card-accent': palette.accent,
    '--card-ink': palette.ink,
    '--card-muted': palette.muted,
  };

  return (
    <div
      ref={ref}
      className={`foil-card foil-card--${format.id} ${featured ? 'foil-card--featured' : ''} ${className}`}
      style={style}
      tabIndex={0}
      role={onSelect ? 'button' : 'group'}
      aria-label={`${format.eyebrow}, ${format.title}. Move the pointer to tilt and reveal holographic foil.`}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        if (touchHold.current) return;
        pressed.current = false;
        resetPointer();
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onFocus={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        writePointer(r.left + r.width * 0.72, r.top + r.height * 0.3);
      }}
      onBlur={resetPointer}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onSelect) {
          e.preventDefault();
          onSelect(format);
        }
      }}
      onClick={() => onSelect?.(format)}
    >
      <div className="foil-card__body">
        <div className="foil-card__texture" aria-hidden="true" />
        <div className="foil-card__stamp" aria-hidden="true" />
        <div className="foil-card__content">
          <div className="foil-card__top">
            <div className="foil-card__identity">
              <span className="foil-card__micro">{format.eyebrow}</span>
              <span className="foil-card__mark" aria-hidden="true">
                {format.id === 'member' ? <Orbit /> : format.id === 'access' ? <Nfc /> : <Sparkles />}
              </span>
            </div>
            <span className="foil-card__serial">{format.index} / 03</span>
          </div>

          <div className="foil-card__middle">
            <div className="foil-card__chip" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="foil-card__sigil" aria-hidden="true">
              <span className="foil-card__sigil-ring foil-card__sigil-ring--outer" />
              <span className="foil-card__sigil-ring foil-card__sigil-ring--inner" />
              <span className="foil-card__sigil-core" />
            </div>
          </div>

          <div className="foil-card__bottom">
            <div>
              <div className="foil-card__title">{format.title}</div>
              <div className="foil-card__descriptor">{format.descriptor}</div>
            </div>
            <div className="foil-card__issuer">
              <span>{format.code}</span>
              <span>{format.date}</span>
            </div>
          </div>

          <div className="foil-card__corner" aria-hidden="true">
            <Contact />
          </div>
        </div>

        {/* Foil stacks above the printed face but stays translucent over type. */}
        <span className="foil-card__holo" aria-hidden="true" />
        <span className="foil-card__grain" aria-hidden="true" />
        <span className="foil-card__shine" aria-hidden="true" />
        <span className="foil-card__rim" aria-hidden="true" />

        {onSelect && (
          <span className="foil-card__open" aria-hidden="true">
            <ArrowUpRight />
          </span>
        )}
      </div>
    </div>
  );
};