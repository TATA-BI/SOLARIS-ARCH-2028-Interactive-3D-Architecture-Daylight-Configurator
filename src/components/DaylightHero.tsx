import { useState } from 'react';
import { ArrowDownRight, Sun, Sunrise, Moon } from 'lucide-react';
import { DAYLIGHT_PRESETS, type DaylightPresetId } from '../data/habitatData';

interface DaylightHeroProps {
  sliderValue: number;
  onSliderChange: (value: number) => void;
  onOpenReservation: () => void;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export default function DaylightHero({
  sliderValue,
  onSliderChange,
  onOpenReservation,
}: DaylightHeroProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Continuous crossfade weights across 0 (Dawn) -> 50 (Noon) -> 100 (Night)
  const dawnOpacity = sliderValue <= 50 ? 1 - sliderValue / 50 : 0;
  const noonOpacity =
    sliderValue <= 50 ? sliderValue / 50 : 1 - (sliderValue - 50) / 50;
  const nightOpacity = sliderValue >= 50 ? (sliderValue - 50) / 50 : 0;

  const activePresetId: DaylightPresetId =
    sliderValue < 28 ? 'dawn' : sliderValue < 72 ? 'noon' : 'night';
  const activePreset =
    DAYLIGHT_PRESETS.find((p) => p.id === activePresetId) ?? DAYLIGHT_PRESETS[0];

  // Simulated electrochromic glass opacity and solar metrics
  const glassOpacityPct =
    sliderValue <= 50
      ? Math.round(lerp(24, 68, sliderValue / 50))
      : Math.round(lerp(68, 8, (sliderValue - 50) / 50));

  const solarHourFloat = lerp(6.3, 23.25, sliderValue / 100);
  const hour = Math.floor(solarHourFloat);
  const minute = Math.round((solarHourFloat - hour) * 60);
  const formattedClock = `${String(hour).padStart(2, '0')}:${String(
    minute === 60 ? 0 : minute
  ).padStart(2, '0')}`;

  const shadowAzimuth = Math.round(lerp(18, 162, sliderValue / 100));

  const getPresetIcon = (id: DaylightPresetId) => {
    if (id === 'dawn') return <Sunrise className="w-3.5 h-3.5" aria-hidden="true" />;
    if (id === 'noon') return <Sun className="w-3.5 h-3.5" aria-hidden="true" />;
    return <Moon className="w-3.5 h-3.5" aria-hidden="true" />;
  };

  return (
    <section id="daylight" className="relative w-full">
      {/* Full-bleed Spatial Glass & Daylight Simulation Stage */}
      <div className="relative w-full min-h-[88svh] flex flex-col justify-end overflow-hidden bg-[#06080B]">
        {/* Layered photorealistic crossfade backdrop */}
        <div className="absolute inset-0 select-none pointer-events-none">
          {DAYLIGHT_PRESETS.map((preset) => {
            const weight =
              preset.id === 'dawn'
                ? dawnOpacity
                : preset.id === 'noon'
                  ? noonOpacity
                  : nightOpacity;

            return (
              <div
                key={preset.id}
                className="absolute inset-0 transition-opacity duration-300 ease-out"
                style={{ opacity: weight }}
              >
                {!failedImages[preset.id] ? (
                  <img
                    src={preset.image}
                    alt={`SOLARIS-ARCH 2028 cliffside organic glass villa at ${preset.label}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [preset.id]: true }))
                    }
                    className="w-full h-full object-cover object-center scale-[1.01]"
                  />
                ) : (
                  <div
                    className="w-full h-full"
                    style={{
                      background: `radial-gradient(circle at 55% 38%, rgba(${preset.accentRgb}, 0.25), #06080B 68%)`,
                    }}
                  />
                )}
              </div>
            );
          })}

          {/* Dynamic spatial lighting & glass tint simulation wash */}
          <div
            className="absolute inset-0 transition-all duration-300"
            style={{
              background: `linear-gradient(${shadowAzimuth}deg, rgba(${activePreset.accentRgb}, 0.14) 0%, transparent 48%, rgba(6, 8, 11, 0.35) 100%)`,
            }}
          />

          {/* Subtle frosted electrochromic sheen responding to glass opacity */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: (glassOpacityPct / 100) * 0.18,
              background:
                'radial-gradient(120% 70% at 50% 25%, rgba(255,255,255,0.28) 0%, transparent 58%)',
            }}
          />

          {/* Measured contrast scrims guaranteeing WCAG AA legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#06080B] via-[#06080B]/48 to-[#06080B]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06080B]/70 via-[#06080B]/20 to-transparent" />
        </div>

        {/* Hero Typography + Spatial Daylight Control Dock */}
        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-6 lg:px-10 pt-36 pb-10 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Primary Proposition */}
            <div className="lg:col-span-7 max-w-2xl">
              <p className="text-[13px] font-medium text-[#CBD5E1] tracking-[0.04em] mb-4">
                SOLARIS-ARCH 2028
                <span className="mx-2 text-white/35" aria-hidden="true">·</span>
                Coastal Parametric Studio
              </p>

              <h1
                className="font-display font-medium tracking-[-0.025em] text-[#F4F6F9] leading-[1.03] mb-5"
                style={{
                  fontSize: 'clamp(2.55rem, 5.1vw, 4.5rem)',
                  textWrap: 'balance',
                }}
              >
                Living glass habitats shaped by tide and daylight.
              </h1>

              <p className="text-[15px] md:text-[17px] leading-[1.6] text-[#CBD5E1] max-w-[54ch] mb-8">
                Sculpted cliffside residences wrapped in electrochromic solar
                glazing. Slide across the coastal light cycle to inspect how the
                architecture tunes opacity, reflection, and thermal equilibrium.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="#layers"
                  className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-[#06080B] bg-[#F4F6F9] hover:bg-white rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Explore 3D Layers
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="text-[14px] text-[#E2E8F0] hover:text-white underline underline-offset-4 decoration-white/35 hover:decoration-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-sm"
                >
                  Schedule Private Viewing
                </button>
              </div>
            </div>

            {/* Interactive Spatial Daylight Simulation Console */}
            <div className="lg:col-span-5">
              <div className="spatial-glass-strong rounded-2xl p-6">
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <div>
                    <h2 className="font-display text-[17px] font-medium text-[#F4F6F9]">
                      Daylight &amp; Glass Simulation
                    </h2>
                    <p className="text-[12px] text-[#94A3B8] mt-1">
                      {activePreset.label}
                      <span className="mx-1.5 text-white/30" aria-hidden="true">·</span>
                      {activePreset.colorTemp}
                    </p>
                  </div>
                  <div className="font-mono tabular-nums text-[22px] font-medium text-[#F4F6F9]">
                    {formattedClock}
                  </div>
                </div>

                {/* Preset segmented buttons */}
                <div
                  role="group"
                  aria-label="Time of day lighting presets"
                  className="grid grid-cols-3 gap-1.5 p-1 bg-white/[0.04] rounded-xl border border-white/[0.07] mb-5"
                >
                  {DAYLIGHT_PRESETS.map((preset) => {
                    const isActive = preset.id === activePresetId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => onSliderChange(preset.sliderValue)}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-[12px] font-medium transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                          isActive
                            ? 'bg-white/[0.14] text-white shadow-sm'
                            : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                        }`}
                      >
                        {getPresetIcon(preset.id)}
                        <span className="truncate">
                          {preset.id === 'night'
                            ? 'Bio Night'
                            : preset.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Continuous spatial slider */}
                <div className="mb-4">
                  <label
                    htmlFor="daylight-spatial-slider"
                    className="sr-only"
                  >
                    Time of day spatial lighting slider
                  </label>
                  <input
                    id="daylight-spatial-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={sliderValue}
                    onChange={(e) => onSliderChange(Number(e.target.value))}
                    className="spatial-slider"
                    style={{
                      background: `linear-gradient(90deg, ${activePreset.accentHex} ${sliderValue}%, rgba(255,255,255,0.18) ${sliderValue}%)`,
                    }}
                  />
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#94A3B8] mt-2.5">
                    <span>06:18</span>
                    <span>12:42</span>
                    <span>23:15</span>
                  </div>
                </div>

                {/* Glass opacity & solar response readout */}
                <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-[12px]">
                  <div>
                    <div className="text-[#94A3B8] mb-0.5">Glass Opacity</div>
                    <div className="font-mono tabular-nums text-[#F4F6F9] font-medium">
                      {glassOpacityPct}% Tint
                    </div>
                  </div>
                  <div>
                    <div className="text-[#94A3B8] mb-0.5">Solar Angle</div>
                    <div className="font-mono tabular-nums text-[#F4F6F9] font-medium">
                      {activePreset.solarAngle}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#94A3B8] mb-0.5">Shadow Axis</div>
                    <div className="font-mono tabular-nums text-[#F4F6F9] font-medium">
                      {shadowAzimuth}°
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Architectural Key Figures Row below Hero */}
      <div className="border-y border-white/[0.08] bg-[#080B10]">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="font-mono tabular-nums text-[26px] md:text-[30px] font-medium text-[#F4F6F9]">
              420 m²
            </div>
            <div className="text-[13px] text-[#94A3B8] mt-1">
              Column-free interior span
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-[26px] md:text-[30px] font-medium text-[#F4F6F9]">
              0.08–0.92
            </div>
            <div className="text-[13px] text-[#94A3B8] mt-1">
              Dynamic glass transmittance
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-[26px] md:text-[30px] font-medium text-[#F4F6F9]">
              14.2 m
            </div>
            <div className="text-[13px] text-[#94A3B8] mt-1">
              Unsupported cliff cantilever
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-[26px] md:text-[30px] font-medium text-[#F4F6F9]">
              Q4 2028
            </div>
            <div className="text-[13px] text-[#94A3B8] mt-1">
              First coastal commission window
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
