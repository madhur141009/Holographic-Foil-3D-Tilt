import { useCallback, useState } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { FoilCard } from './components/FoilCard';
import { StudioHeader, Footer } from './components/StudioHeader';
import { CARD_FORMATS, FOIL_PALETTES, type CardFormat, type FoilPaletteId } from './data/foilData';
import { useReducedMotion } from './hooks/useReducedMotion';

export function App() {
  const [paletteId, setPaletteId] = useState<FoilPaletteId>('rose');
  const [foilIntensity, setFoilIntensity] = useState(0.82);
  const [tiltStrength, setTiltStrength] = useState(13);
  const [featuredId, setFeaturedId] = useState(CARD_FORMATS[0].id);
  const reducedMotion = useReducedMotion();

  const palette = FOIL_PALETTES.find((p) => p.id === paletteId) ?? FOIL_PALETTES[0];
  const featured = CARD_FORMATS.find((f) => f.id === featuredId) ?? CARD_FORMATS[0];

  const jump = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const chooseFormat = useCallback((id: CardFormat['id']) => {
    setFeaturedId(id);
    document.getElementById('top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleFoilMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--px', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty('--py', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  return (
    <div className="foil-site min-h-screen text-[#F6F0E9]" style={{ '--accent': palette.accent } as React.CSSProperties}>
      <div className="foil-atmosphere" aria-hidden="true">
        <div className="foil-atmosphere__orb" />
        <div className="foil-atmosphere__grid" />
        <div className="foil-atmosphere__grain" />
      </div>

      <StudioHeader onJump={jump} />

      <main className="relative z-10">
        {/* Hero: one editorial composition with one dominant live foil card. */}
        <section id="top" className="foil-hero mx-auto grid min-h-[100svh] max-w-[1440px] grid-cols-1 items-center gap-8 px-4 pb-12 pt-24 sm:px-7 sm:pt-28 lg:grid-cols-[0.84fr_1.16fr] lg:gap-12 lg:pb-14">
          <div className="foil-hero__copy relative z-10 max-w-[580px]">
            <div className="foil-eyebrow">
              <span className="foil-eyebrow__rule" />
              <span>Effect 07 · Surface interaction</span>
            </div>
            <h1 className="mt-5 font-display text-[clamp(3.15rem,7.5vw,6.75rem)] leading-[0.88] text-[#F5F0E9]">
              Light has
              <br />
              <span className="foil-serif">another side.</span>
            </h1>
            <p className="mt-5 max-w-[420px] text-[14px] leading-relaxed text-white/64 sm:text-[15px]">
              A physical card surface in your browser. Tilt it toward the light and watch the foil, glare and fine grain move with your hand.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={() => jump('showcase')} className="foil-button foil-button--primary">
                Explore the surfaces <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <span className="foil-button__hint">
                <span className="foil-hint-dot" />
                Pointer tracked · CSS only
              </span>
            </div>

            <div className="mt-9 flex items-center gap-3 border-t border-white/[0.08] pt-4 font-tech text-[9px] uppercase tracking-[0.17em] text-white/42">
              <span>MEMBERSHIP</span>
              <span className="h-3 w-px bg-white/15" />
              <span>ACCESS PASS</span>
              <span className="h-3 w-px bg-white/15" />
              <span>COLLECTOR EDITION</span>
            </div>
          </div>

          <div className="foil-hero__stage relative mx-auto flex w-full max-w-[680px] items-center justify-center lg:max-w-none">
            <div className="foil-card-halo" aria-hidden="true" />
            <div className="foil-card-shadow foil-card-shadow--back" aria-hidden="true" />
            <div className="foil-card-shadow foil-card-shadow--front" aria-hidden="true" />
            <FoilCard
              key={`${featured.id}-${palette.id}`}
              format={featured}
              palette={palette}
              intensity={foilIntensity}
              tiltStrength={tiltStrength}
              featured
              reducedMotion={reducedMotion}
            />
            <div className="foil-stage-index" aria-hidden="true">
              <span>FIG. 01</span>
              <span>SPECULAR / LIVE</span>
            </div>
            <div className="foil-stage-corner" aria-hidden="true">
              <span className="foil-corner-line" />
              <span>MOVE THE LIGHT</span>
            </div>
          </div>
        </section>

        {/* The interaction controls are a small, useful lab rather than a promo card. */}
        <section id="showcase" className="mx-auto max-w-[1440px] scroll-mt-20 px-4 pb-20 sm:px-7 sm:pb-24">
          <div className="foil-section-head flex flex-col gap-5 border-t border-white/[0.08] pt-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="foil-eyebrow">
                <span className="foil-eyebrow__rule" />
                <span>01 / Foil desk</span>
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.2rem)] leading-[0.98] text-[#F5F0E9]">
                Three surfaces. One moving light.
              </h2>
              <p className="mt-2 max-w-[540px] text-[13px] leading-relaxed text-white/55">
                Hover the samples. Choose a finish. Every highlight follows your cursor in real time.
              </p>
            </div>

            <div className="foil-lab-controls flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-3.5 sm:flex-row sm:items-center sm:gap-5">
              <div className="foil-palette-control">
                <span className="foil-control-label">Finish</span>
                <div role="group" aria-label="Holographic finish palette" className="flex items-center gap-2.5">
                  {FOIL_PALETTES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-label={p.name}
                      aria-pressed={p.id === paletteId}
                      title={p.name}
                      onClick={() => setPaletteId(p.id)}
                      className={`foil-swatch ${p.id === paletteId ? 'is-selected' : ''}`}
                      style={{
                        background: `conic-gradient(from 210deg, rgb(${p.foilA}), rgb(${p.foilB}), rgb(${p.foilC}), rgb(${p.foilA}))`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <span className="hidden h-8 w-px bg-white/10 sm:block" />

              <label className="foil-range-control">
                <span className="foil-range-top">
                  <span className="foil-control-label">Foil strength</span>
                  <span className="foil-control-value">{Math.round(foilIntensity * 100)}%</span>
                </span>
                <input
                  type="range"
                  min={0.18}
                  max={1.35}
                  step={0.01}
                  value={foilIntensity}
                  onChange={(e) => setFoilIntensity(Number(e.target.value))}
                  aria-label="Holographic foil strength"
                  className="foil-range"
                />
              </label>

              <label className="foil-range-control">
                <span className="foil-range-top">
                  <span className="foil-control-label">Tilt</span>
                  <span className="foil-control-value">{tiltStrength}°</span>
                </span>
                <input
                  type="range"
                  min={4}
                  max={22}
                  step={1}
                  value={tiltStrength}
                  onChange={(e) => setTiltStrength(Number(e.target.value))}
                  aria-label="3D card tilt strength"
                  className="foil-range"
                />
              </label>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
            {CARD_FORMATS.map((format, i) => (
              <div key={format.id} className="foil-sample-wrap">
                <FoilCard
                  format={format}
                  palette={palette}
                  intensity={foilIntensity}
                  tiltStrength={tiltStrength}
                  reducedMotion={reducedMotion}
                  onSelect={() => chooseFormat(format.id)}
                  className="foil-card--sample"
                />
                <div className="mt-3 flex items-center justify-between gap-3 px-0.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="font-tech text-[9px] text-white/35">0{i + 1}</span>
                    <span className="font-editorial truncate text-[14px] text-[#F5F0E9]">{format.eyebrow}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => chooseFormat(format.id)}
                    aria-label={`Feature ${format.eyebrow} card`}
                    className={`foil-select-link ${featuredId === format.id ? 'is-active' : ''}`}
                  >
                    {featuredId === format.id ? 'On stage' : 'Feature'}
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Physical laminate system: one job, one headline, minimal editorial detail. */}
        <section id="layers" className="foil-layers-section scroll-mt-16">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-16 sm:px-7 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="max-w-[440px]">
              <div className="foil-eyebrow">
                <span className="foil-eyebrow__rule" />
                <span>02 / Material stack</span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] text-[#F5F0E9]">
                Light, laminated.
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-white/58">
                The foil is a small lighting system: a shifting interference field, a specular hotspot, and a fine diffraction grain — layered over a card face that stays legible.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 font-tech text-[9.5px] uppercase tracking-[0.16em] text-white/45">
                <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" />
                CSS gradients · blend modes · pointer coordinates
              </div>
            </div>

            <div className="foil-layer-list">
              {[
                { n: '01', title: 'Interference film', copy: 'A prismatic conic field shifts its spectrum as the surface rotates.', color: '#FF6B8B' },
                { n: '02', title: 'Moving specular', copy: 'A soft elliptical light source tracks the pointer across the face.', color: '#FBBF24' },
                { n: '03', title: 'Embossed diffraction', copy: 'Fine etched lines and micrograin catch light without competing with the print.', color: '#82DDF4' },
              ].map((layer) => (
                <div key={layer.n} onMouseMove={handleFoilMove} className="foil-layer-row">
                  <span className="foil-layer-row__num" style={{ color: layer.color }}>{layer.n}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-editorial text-[16px] text-[#F5F0E9]">{layer.title}</h3>
                    <p className="mt-1 max-w-[510px] text-[12.5px] leading-relaxed text-white/52">{layer.copy}</p>
                  </div>
                  <div className="foil-layer-row__swatch" style={{ '--row-accent': layer.color } as React.CSSProperties} aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;