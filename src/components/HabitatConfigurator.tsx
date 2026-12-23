import { Download, ArrowUpRight, Compass } from 'lucide-react';
import {
  ORIENTATIONS,
  type BlueprintSummary,
  type HabitatConfig,
} from '../data/habitatData';

interface HabitatConfiguratorProps {
  config: HabitatConfig;
  summary: BlueprintSummary;
  accentHex: string;
  accentRgb: string;
  onChange: (next: HabitatConfig) => void;
  onOpenReservation: () => void;
}

export function downloadBlueprintBrief(
  config: HabitatConfig,
  summary: BlueprintSummary
) {
  const orientation =
    ORIENTATIONS.find((o) => o.id === config.orientation)?.label ??
    'West Horizon';

  const content = [
    'SOLARIS-ARCH 2028 — LIVING GLASS HABITATS',
    'BESPOKE ARCHITECTURAL BLUEPRINT BRIEF',
    '------------------------------------------------------------',
    `Cliff Elevation:         ${config.elevation} m above sea level`,
    `Glass Transparency:      ${config.transparency}% visible transmittance`,
    `Smart Energy Autonomy:   ${config.autonomy}% off-grid autonomy`,
    `Horizon Orientation:     ${orientation}`,
    '',
    'COMPUTED STRUCTURAL & ENVIRONMENTAL SUMMARY',
    '------------------------------------------------------------',
    `Estimated Investment:    $${summary.investmentMillions.toFixed(2)}M USD`,
    `Structural Class:        ${summary.structuralClass}`,
    `Cantilever Reach:        ${summary.cantileverReachM} m`,
    `Bedrock Foundation:      ${summary.foundationDepthM} m post-tensioned depth`,
    `Wind Load Rating:        ${summary.windRatingKmh} km/h`,
    `Daily Solar Harvest:     ${summary.dailySolarKwh} kWh / day`,
    `Battery Reserve:         ${summary.batteryKwh} kWh solid-state`,
    `Glazing Thermal U-Value: ${summary.glazingUValue} W/m²K`,
    `Water Independence:      ${summary.waterIndependenceDays} days buffer`,
    `Annual Carbon Offset:    ${summary.carbonOffsetTons} tCO₂e / year`,
    `Target Commission:       ${summary.deliveryQuarter}`,
    '',
    'Studio Inquiry: private-commissions@solaris-arch.studio',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `solaris-arch-blueprint-${config.elevation}m.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function HabitatConfigurator({
  config,
  summary,
  accentHex,
  accentRgb,
  onChange,
  onOpenReservation,
}: HabitatConfiguratorProps) {
  const elevNorm = (config.elevation - 18) / (120 - 18);
  const transNorm = (config.transparency - 10) / (95 - 10);
  const autoNorm = (config.autonomy - 60) / (100 - 60);

  // Dynamic parametric SVG coordinates for the cliff & cantilevered villa cross-section
  const seaY = 278;
  const cliffTopY = Math.round(206 - elevNorm * 92); // rises smoothly as elevation increases
  const villaY = cliffTopY - 38;
  const foundationEndY = Math.min(298, cliffTopY + 34 + Math.round(autoNorm * 38));
  const cantileverLeftX = Math.round(166 - (1 - elevNorm * 0.25) * 44);
  const glassFillOpacity = Number((0.12 + transNorm * 0.56).toFixed(2));
  const interiorGlowOpacity = Number((0.28 + transNorm * 0.45).toFixed(2));
  const solarRibCount = 4 + Math.round(autoNorm * 6);
  const activeOrientation =
    ORIENTATIONS.find((o) => o.id === config.orientation) ?? ORIENTATIONS[0];

  return (
    <section
      id="configure"
      className="relative py-24 lg:py-32 bg-[#080B10] border-t border-white/[0.07]"
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="max-w-2xl mb-14">
          <p className="text-[13px] font-medium text-[#94A3B8] mb-3">
            02. Parametric Commission Studio
          </p>
          <h2
            className="font-display font-medium tracking-[-0.02em] text-[#F4F6F9] leading-[1.08] mb-4"
            style={{
              fontSize: 'clamp(2rem, 3.6vw, 3.1rem)',
              textWrap: 'balance',
            }}
          >
            Bespoke habitat configurator
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.6] text-[#94A3B8] max-w-[58ch]">
            Tune cliff elevation, glazing transparency, and energy autonomy to
            compute structural anchoring depth, solar output, and a live
            elevation blueprint.
          </p>
        </div>

        {/* Main 2-column configurator split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Interactive Sliders & Orientation Controls */}
          <div className="lg:col-span-5 space-y-8">
            {/* Slider 1: Cliff Elevation */}
            <div className="pb-7 border-b border-white/[0.08]">
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <label
                  htmlFor="config-elevation"
                  className="font-display text-[17px] font-medium text-[#F4F6F9]"
                >
                  Cliff Elevation
                </label>
                <span className="font-mono tabular-nums text-[20px] font-medium text-[#F4F6F9]">
                  {config.elevation} m
                </span>
              </div>
              <p className="text-[13px] text-[#94A3B8] mb-5">
                Height above mean sea level driving wind bracing and anchor depth.
              </p>
              <input
                id="config-elevation"
                type="range"
                min={18}
                max={120}
                step={2}
                value={config.elevation}
                onChange={(e) =>
                  onChange({ ...config, elevation: Number(e.target.value) })
                }
                className="spatial-slider"
                style={{
                  background: `linear-gradient(90deg, ${accentHex} ${elevNorm * 100}%, rgba(255,255,255,0.18) ${elevNorm * 100}%)`,
                }}
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#94A3B8] mt-2.5">
                <span>18 m Tidal</span>
                <span>68 m Bluff</span>
                <span>120 m Crest</span>
              </div>
            </div>

            {/* Slider 2: Glass Transparency */}
            <div className="pb-7 border-b border-white/[0.08]">
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <label
                  htmlFor="config-transparency"
                  className="font-display text-[17px] font-medium text-[#F4F6F9]"
                >
                  Glass Transparency
                </label>
                <span className="font-mono tabular-nums text-[20px] font-medium text-[#F4F6F9]">
                  {config.transparency}%
                </span>
              </div>
              <p className="text-[13px] text-[#94A3B8] mb-5">
                Default electrochromic daylight aperture across the panoramic shell.
              </p>
              <input
                id="config-transparency"
                type="range"
                min={10}
                max={95}
                step={1}
                value={config.transparency}
                onChange={(e) =>
                  onChange({ ...config, transparency: Number(e.target.value) })
                }
                className="spatial-slider"
                style={{
                  background: `linear-gradient(90deg, ${accentHex} ${transNorm * 100}%, rgba(255,255,255,0.18) ${transNorm * 100}%)`,
                }}
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#94A3B8] mt-2.5">
                <span>10% Privacy Tint</span>
                <span>55% Balanced</span>
                <span>95% Open Horizon</span>
              </div>
            </div>

            {/* Slider 3: Smart Energy Autonomy */}
            <div className="pb-7 border-b border-white/[0.08]">
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <label
                  htmlFor="config-autonomy"
                  className="font-display text-[17px] font-medium text-[#F4F6F9]"
                >
                  Smart Energy Autonomy
                </label>
                <span className="font-mono tabular-nums text-[20px] font-medium text-[#F4F6F9]">
                  {config.autonomy}%
                </span>
              </div>
              <p className="text-[13px] text-[#94A3B8] mb-5">
                Target ratio of photovoltaic canopy generation and geothermal storage.
              </p>
              <input
                id="config-autonomy"
                type="range"
                min={60}
                max={100}
                step={1}
                value={config.autonomy}
                onChange={(e) =>
                  onChange({ ...config, autonomy: Number(e.target.value) })
                }
                className="spatial-slider"
                style={{
                  background: `linear-gradient(90deg, ${accentHex} ${autoNorm * 100}%, rgba(255,255,255,0.18) ${autoNorm * 100}%)`,
                }}
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#94A3B8] mt-2.5">
                <span>60% Hybrid</span>
                <span>80% Resilient</span>
                <span>100% Zero-Grid</span>
              </div>
            </div>

            {/* Orientation Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center gap-2 text-[14px] font-medium text-[#F4F6F9]">
                  <Compass className="w-4 h-4 text-[#94A3B8]" aria-hidden="true" />
                  Horizon Orientation
                </span>
                <span className="font-mono tabular-nums text-[12px] text-[#94A3B8]">
                  {activeOrientation.bearing}
                </span>
              </div>
              <div
                role="group"
                aria-label="Habitat horizon orientation"
                className="grid grid-cols-3 gap-1.5 p-1 bg-white/[0.04] rounded-xl border border-white/[0.08]"
              >
                {ORIENTATIONS.map((orientation) => {
                  const isActive = orientation.id === config.orientation;
                  return (
                    <button
                      key={orientation.id}
                      type="button"
                      onClick={() =>
                        onChange({ ...config, orientation: orientation.id })
                      }
                      className={`py-2.5 px-2 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-white/[0.14] text-white'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {orientation.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Architectural Blueprint Summary & Parametric Cross-Section */}
          <div className="lg:col-span-7">
            <div className="spatial-glass rounded-2xl overflow-hidden">
              {/* Top Blueprint Header */}
              <div className="px-6 py-5 border-b border-white/[0.08] flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-display text-[19px] font-medium text-[#F4F6F9]">
                    Live Architectural Blueprint
                  </h3>
                  <p className="text-[12px] text-[#94A3B8] mt-1">
                    {summary.structuralClass}
                    <span className="mx-1.5 text-white/30" aria-hidden="true">·</span>
                    Target delivery {summary.deliveryQuarter}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-[#94A3B8]">
                    Estimated Commission
                  </div>
                  <div className="font-mono tabular-nums text-[24px] font-medium text-[#F4F6F9]">
                    ${summary.investmentMillions.toFixed(2)}M
                  </div>
                </div>
              </div>

              {/* Dynamic Parametric Cross-Section SVG */}
              <div className="relative bg-[#06090F] px-4 py-6 border-b border-white/[0.08]">
                <svg
                  viewBox="0 0 640 310"
                  className="w-full h-auto block"
                  role="img"
                  aria-label={`Live elevation cross-section showing cliff height of ${config.elevation} meters, glass transparency ${config.transparency} percent, and energy autonomy ${config.autonomy} percent.`}
                >
                  <defs>
                    <pattern
                      id="bpGrid"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="1"
                      />
                    </pattern>
                    <linearGradient id="seaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={accentHex} stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#06090F" stopOpacity="0.05" />
                    </linearGradient>
                    <linearGradient id="cliffFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
                    </linearGradient>
                    <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor={accentHex} stopOpacity={glassFillOpacity} />
                      <stop offset="100%" stopColor="#F4F6F9" stopOpacity={glassFillOpacity * 0.45} />
                    </linearGradient>
                  </defs>

                  <rect width="640" height="310" fill="url(#bpGrid)" />

                  {/* Sea horizon plane */}
                  <rect
                    x="0"
                    y={seaY}
                    width="640"
                    height={310 - seaY}
                    fill="url(#seaFill)"
                  />
                  <line
                    x1="0"
                    y1={seaY}
                    x2="640"
                    y2={seaY}
                    stroke={accentHex}
                    strokeOpacity="0.55"
                    strokeWidth="1"
                  />
                  <text
                    x="18"
                    y={seaY - 8}
                    fill="rgba(203,213,225,0.75)"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    0.0 m SEA DATUM
                  </text>

                  {/* Parametric coastal cliff mass */}
                  <path
                    d={`M 278 310 L 298 ${cliffTopY + 62} L 284 ${cliffTopY + 18} L 310 ${cliffTopY} L 640 ${cliffTopY} L 640 310 Z`}
                    fill="url(#cliffFill)"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.2"
                  />

                  {/* Subterranean AI Climate Core & Geothermal Tiebacks */}
                  <g>
                    <line
                      x1="342"
                      y1={cliffTopY}
                      x2="342"
                      y2={foundationEndY}
                      stroke={accentHex}
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <line
                      x1="396"
                      y1={cliffTopY}
                      x2="396"
                      y2={foundationEndY}
                      stroke={accentHex}
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <line
                      x1="450"
                      y1={cliffTopY}
                      x2="450"
                      y2={foundationEndY}
                      stroke={accentHex}
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <rect
                      x="328"
                      y={cliffTopY + 16}
                      width="136"
                      height="24"
                      rx="4"
                      fill={`rgba(${accentRgb}, 0.16)`}
                      stroke={accentHex}
                      strokeOpacity="0.7"
                      strokeWidth="1"
                    />
                    <text
                      x="396"
                      y={cliffTopY + 32}
                      textAnchor="middle"
                      fill="#F4F6F9"
                      fontSize="9"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      CLIMATE CORE · {summary.batteryKwh} kWh
                    </text>
                  </g>

                  {/* Cantilevered Infinity Ocean Terrace */}
                  <path
                    d={`M ${cantileverLeftX} ${cliffTopY - 2} L 535 ${cliffTopY - 2} L 535 ${cliffTopY + 6} L ${cantileverLeftX + 18} ${cliffTopY + 6} Q 252 ${cliffTopY + 12} 310 ${cliffTopY + 34} L 310 ${cliffTopY + 12} Z`}
                    fill="rgba(244,246,249,0.16)"
                    stroke="#F4F6F9"
                    strokeOpacity="0.82"
                    strokeWidth="1.2"
                  />

                  {/* Curved Glass Living Volume */}
                  <path
                    d={`M ${cantileverLeftX + 36} ${cliffTopY - 2} Q ${cantileverLeftX + 75} ${villaY - 18} 348 ${villaY} Q 436 ${villaY - 20} 512 ${cliffTopY - 2} Z`}
                    fill="url(#glassGrad)"
                    stroke="#F4F6F9"
                    strokeWidth="1.4"
                  />

                  {/* Interior architectural light rays scaling with transparency */}
                  <path
                    d={`M ${cantileverLeftX + 60} ${cliffTopY - 4} L ${cantileverLeftX + 95} ${villaY + 6} L 350 ${cliffTopY - 4} Z`}
                    fill={accentHex}
                    opacity={interiorGlowOpacity * 0.25}
                  />

                  {/* Dynamic Photovoltaic Solar Canopy Ribs scaling with Energy Autonomy */}
                  {Array.from({ length: solarRibCount }).map((_, idx) => {
                    const t = idx / Math.max(1, solarRibCount - 1);
                    const rx = cantileverLeftX + 62 + t * (488 - (cantileverLeftX + 62));
                    const ry = villaY - 10 + Math.abs(t - 0.5) * 20;
                    return (
                      <line
                        key={idx}
                        x1={rx}
                        y1={ry}
                        x2={rx + 12}
                        y2={ry + 18}
                        stroke={accentHex}
                        strokeOpacity="0.8"
                        strokeWidth="1.2"
                      />
                    );
                  })}

                  {/* Elevation Vertical Dimension Line */}
                  <g>
                    <line
                      x1="62"
                      y1={cliffTopY}
                      x2="62"
                      y2={seaY}
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="1"
                    />
                    <line x1="56" y1={cliffTopY} x2="68" y2={cliffTopY} stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
                    <line x1="56" y1={seaY} x2="68" y2={seaY} stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
                    <text
                      x="74"
                      y={(cliffTopY + seaY) / 2 + 4}
                      fill="#F4F6F9"
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      +{config.elevation}.0 m
                    </text>
                  </g>

                  {/* Cantilever Horizontal Dimension Line */}
                  <g>
                    <line
                      x1={cantileverLeftX}
                      y1={cliffTopY + 52}
                      x2="300"
                      y2={cliffTopY + 52}
                      stroke="rgba(255,255,255,0.4)"
                      strokeWidth="1"
                    />
                    <text
                      x={(cantileverLeftX + 300) / 2}
                      y={cliffTopY + 67}
                      textAnchor="middle"
                      fill="#CBD5E1"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {summary.cantileverReachM} m CANTILEVER
                    </text>
                  </g>

                  {/* Orientation compass indicator */}
                  <text
                    x="622"
                    y="28"
                    textAnchor="end"
                    fill="rgba(203,213,225,0.8)"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {activeOrientation.bearing} · {config.transparency}% VLT
                  </text>
                </svg>
              </div>

              {/* Engineering Specifications Matrix */}
              <div className="p-6 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-6">
                <div>
                  <div className="text-[12px] text-[#94A3B8] mb-1">
                    Daily Solar Harvest
                  </div>
                  <div className="font-mono tabular-nums text-[19px] font-medium text-[#F4F6F9]">
                    {summary.dailySolarKwh} kWh
                  </div>
                </div>
                <div>
                  <div className="text-[12px] text-[#94A3B8] mb-1">
                    Wind Load Rating
                  </div>
                  <div className="font-mono tabular-nums text-[19px] font-medium text-[#F4F6F9]">
                    {summary.windRatingKmh} km/h
                  </div>
                </div>
                <div>
                  <div className="text-[12px] text-[#94A3B8] mb-1">
                    Foundation Depth
                  </div>
                  <div className="font-mono tabular-nums text-[19px] font-medium text-[#F4F6F9]">
                    {summary.foundationDepthM} m
                  </div>
                </div>
                <div>
                  <div className="text-[12px] text-[#94A3B8] mb-1">
                    Annual Carbon Offset
                  </div>
                  <div className="font-mono tabular-nums text-[19px] font-medium text-[#F4F6F9]">
                    {summary.carbonOffsetTons} t
                  </div>
                </div>
                <div>
                  <div className="text-[12px] text-[#94A3B8] mb-1">
                    Glazing U-Value
                  </div>
                  <div className="font-mono tabular-nums text-[19px] font-medium text-[#F4F6F9]">
                    {summary.glazingUValue} W/m²K
                  </div>
                </div>
                <div>
                  <div className="text-[12px] text-[#94A3B8] mb-1">
                    Water Reserve
                  </div>
                  <div className="font-mono tabular-nums text-[19px] font-medium text-[#F4F6F9]">
                    {summary.waterIndependenceDays} Days
                  </div>
                </div>
              </div>

              {/* Configurator Action Bar */}
              <div className="px-6 py-5 border-t border-white/[0.08] bg-white/[0.02] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => downloadBlueprintBrief(config, summary)}
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Brief (.txt)
                </button>

                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-medium text-[#06080B] bg-[#F4F6F9] hover:bg-white rounded-full transition-colors whitespace-nowrap cursor-pointer"
                >
                  Reserve Private Viewing
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
