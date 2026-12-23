import { useRef, useState } from 'react';
import { RotateCcw, Layers, Move3d } from 'lucide-react';
import {
  ARCH_LAYERS,
  LAYER_IMAGES,
  type ArchLayerId,
} from '../data/habitatData';

interface LayerExplorerProps {
  accentHex: string;
  accentRgb: string;
}

export default function LayerExplorer({
  accentHex,
  accentRgb,
}: LayerExplorerProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  const [tilt, setTilt] = useState({ rotateX: 42, rotateY: -22 });
  const [explodeFactor, setExplodeFactor] = useState(0.76); // 0 to 1
  const [activeLayerId, setActiveLayerId] = useState<ArchLayerId>('shell');
  const [filterMode, setFilterMode] = useState<'all' | ArchLayerId>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeLayer =
    ARCH_LAYERS.find((l) => l.id === activeLayerId) ?? ARCH_LAYERS[0];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) {
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      setTilt((prev) => ({
        rotateX: Math.max(14, Math.min(68, prev.rotateX - dy * 0.25)),
        rotateY: Math.max(-52, Math.min(52, prev.rotateY + dx * 0.28)),
      }));
      return;
    }

    // Subtle spatial parallax response when hovering without dragging
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: 42 - normY * 14,
      rotateY: -22 + normX * 20,
    });
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleResetView = () => {
    setTilt({ rotateX: 42, rotateY: -22 });
    setExplodeFactor(0.76);
    setFilterMode('all');
  };

  const handleSelectLayer = (id: ArchLayerId) => {
    setActiveLayerId(id);
    if (filterMode !== 'all') {
      setFilterMode(id);
    }
  };

  return (
    <section
      id="layers"
      className="relative py-24 lg:py-32 bg-[#06080B] overflow-hidden"
    >
      {/* Quiet radial spatial ambient wash */}
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full blur-[140px] pointer-events-none opacity-20 transition-colors duration-500"
        style={{ backgroundColor: accentHex }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#94A3B8] mb-3">
              01. Spatial Structural Anatomy
            </p>
            <h2
              className="font-display font-medium tracking-[-0.02em] text-[#F4F6F9] leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              Interactive 3D architectural layer explorer
            </h2>
          </div>

          {/* Filter controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/[0.04] rounded-xl border border-white/[0.08] self-start">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3.5 py-2 text-[12px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-white/[0.14] text-white'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              All Layers
            </button>
            {ARCH_LAYERS.filter((l) => l.id !== 'atrium').map((layer) => (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  setActiveLayerId(layer.id);
                  setFilterMode(layer.id);
                }}
                className={`px-3.5 py-2 text-[12px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterMode === layer.id
                    ? 'bg-white/[0.14] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {layer.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Two-column interactive layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 3D Parallax Exploded Layer Viewport */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              ref={viewportRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="relative flex-1 min-h-[460px] md:min-h-[540px] rounded-2xl border border-white/[0.09] bg-[#0A0E14] overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none perspective-viewport flex items-center justify-center"
              aria-label="Interactive 3D architectural layer viewport. Drag to rotate or click layer hotspots."
            >
              {/* Subtle precision reference grid */}
              <div
                className="absolute inset-0 opacity-[0.14] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />

              {/* Viewport hint */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 text-[12px] text-[#94A3B8] pointer-events-none">
                <Move3d className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Drag or move cursor to tilt</span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleResetView();
                }}
                className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-[#CBD5E1] hover:text-white bg-[#06080B]/70 backdrop-blur-md border border-white/15 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset View
              </button>

              {/* 3D Stacked Architectural Planes */}
              <div
                className="relative w-[290px] sm:w-[390px] md:w-[440px] h-[200px] sm:h-[250px] md:h-[280px] preserve-3d transition-transform duration-150 ease-out"
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateZ(${tilt.rotateY * 0.65}deg) rotateY(${tilt.rotateY * 0.35}deg)`,
                }}
              >
                {ARCH_LAYERS.map((layer) => {
                  const isFocused = activeLayerId === layer.id;
                  const isDimmed =
                    filterMode !== 'all' && filterMode !== layer.id;
                  const translateZ = layer.baseZ * (0.28 + explodeFactor * 1.15);

                  const imageSrc =
                    layer.id === 'shell'
                      ? LAYER_IMAGES.glassShell
                      : layer.id === 'atrium'
                        ? LAYER_IMAGES.interiorAtrium
                        : layer.id === 'terrace'
                          ? LAYER_IMAGES.oceanTerrace
                          : null;

                  return (
                    <div
                      key={layer.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectLayer(layer.id);
                      }}
                      className="absolute inset-0 rounded-2xl overflow-hidden preserve-3d cursor-pointer transition-all duration-300"
                      style={{
                        transform: `translateZ(${translateZ}px)`,
                        opacity: isDimmed ? 0.16 : isFocused ? 0.98 : 0.72,
                        border: isFocused
                          ? `1.5px solid rgba(${accentRgb}, 0.85)`
                          : '1px solid rgba(255, 255, 255, 0.22)',
                        boxShadow: isFocused
                          ? `0 24px 60px rgba(0, 0, 0, 0.62), 0 0 32px rgba(${accentRgb}, 0.18)`
                          : '0 18px 40px rgba(0, 0, 0, 0.48)',
                        backgroundColor:
                          layer.id === 'climate'
                            ? 'rgba(8, 16, 24, 0.88)'
                            : 'rgba(10, 14, 20, 0.55)',
                      }}
                    >
                      {/* Render layer visual */}
                      {imageSrc && !failedImages[layer.id] ? (
                        <img
                          src={imageSrc}
                          alt={layer.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [layer.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover opacity-80"
                        />
                      ) : null}

                      {/* Parametric CAD Vector Overlay per layer */}
                      {layer.id === 'shell' && (
                        <svg
                          viewBox="0 0 440 280"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          aria-hidden="true"
                        >
                          <path
                            d="M28 190 Q120 40 230 85 T412 155"
                            fill="none"
                            stroke={accentHex}
                            strokeWidth="1.4"
                            strokeOpacity="0.85"
                          />
                          <path
                            d="M50 220 Q165 75 265 110 T396 190"
                            fill="none"
                            stroke="rgba(255,255,255,0.55)"
                            strokeWidth="0.8"
                            strokeDasharray="4 4"
                          />
                          <path
                            d="M110 70 L205 235 M200 56 L295 220 M290 88 L370 210"
                            stroke="rgba(255,255,255,0.28)"
                            strokeWidth="0.7"
                          />
                        </svg>
                      )}

                      {layer.id === 'atrium' && (
                        <svg
                          viewBox="0 0 440 280"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          aria-hidden="true"
                        >
                          <ellipse
                            cx="220"
                            cy="145"
                            rx="145"
                            ry="84"
                            fill="none"
                            stroke="rgba(255,255,255,0.45)"
                            strokeWidth="1"
                          />
                          <ellipse
                            cx="205"
                            cy="145"
                            rx="92"
                            ry="50"
                            fill="none"
                            stroke={accentHex}
                            strokeWidth="1.1"
                            strokeOpacity="0.75"
                          />
                        </svg>
                      )}

                      {layer.id === 'terrace' && (
                        <svg
                          viewBox="0 0 440 280"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          aria-hidden="true"
                        >
                          <path
                            d="M40 210 C130 175 270 140 400 175 L400 250 L40 250 Z"
                            fill={`rgba(${accentRgb}, 0.14)`}
                            stroke={accentHex}
                            strokeWidth="1.1"
                          />
                        </svg>
                      )}

                      {layer.id === 'climate' && (
                        <svg
                          viewBox="0 0 440 280"
                          className="w-full h-full pointer-events-none"
                          aria-hidden="true"
                        >
                          <defs>
                            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor={accentHex} stopOpacity="0.34" />
                              <stop offset="100%" stopColor="#06080B" stopOpacity="0" />
                            </radialGradient>
                          </defs>
                          <rect width="440" height="280" fill="url(#coreGlow)" />
                          {[36, 68, 102, 136].map((r, i) => (
                            <circle
                              key={r}
                              cx="220"
                              cy="140"
                              r={r}
                              fill="none"
                              stroke={i === 1 ? accentHex : 'rgba(255,255,255,0.22)'}
                              strokeWidth={i === 1 ? '1.4' : '0.8'}
                              strokeDasharray={i === 2 ? '6 6' : undefined}
                            />
                          ))}
                          <line x1="60" y1="140" x2="380" y2="140" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
                          <line x1="220" y1="24" x2="220" y2="256" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
                        </svg>
                      )}

                      {/* Subtle edge label inside layer */}
                      <div className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-[0.06em] text-white/85 bg-[#06080B]/70 px-2 py-0.5 rounded-md pointer-events-none">
                        {layer.index} · {layer.shortName}
                      </div>

                      {/* Interactive numbered hotspot node */}
                      <button
                        type="button"
                        aria-label={`Inspect ${layer.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectLayer(layer.id);
                        }}
                        style={{
                          left: `${layer.hotspotPosition.x}%`,
                          top: `${layer.hotspotPosition.y}%`,
                          transform: 'translate(-50%, -50%) translateZ(14px)',
                          backgroundColor: isFocused ? accentHex : '#F4F6F9',
                          color: '#06080B',
                        }}
                        className="absolute w-7 h-7 rounded-full font-mono text-[11px] font-semibold flex items-center justify-center shadow-lg transition-transform duration-150 hover:scale-115 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        {layer.index}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Layer Separation Control */}
              <div
                className="absolute bottom-4 inset-x-4 sm:inset-x-6 z-20 spatial-glass-strong rounded-xl px-4 py-3 flex items-center gap-4"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2 text-[12px] text-[#CBD5E1] whitespace-nowrap shrink-0">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Layer Separation</span>
                </div>
                <label htmlFor="explode-layer-slider" className="sr-only">
                  Layer separation distance
                </label>
                <input
                  id="explode-layer-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(explodeFactor * 100)}
                  onChange={(e) => setExplodeFactor(Number(e.target.value) / 100)}
                  className="spatial-slider"
                />
                <span className="font-mono tabular-nums text-[12px] text-[#F4F6F9] w-10 text-right shrink-0">
                  {Math.round(explodeFactor * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Right: Synchronized Layer Dossier */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Layer selector list */}
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {ARCH_LAYERS.map((layer) => {
                const isActive = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => handleSelectLayer(layer.id)}
                    className={`w-full text-left py-4 px-2 flex items-center justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                      isActive ? 'text-white' : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className="font-mono tabular-nums text-[12px] shrink-0"
                        style={{ color: isActive ? accentHex : undefined }}
                      >
                        {layer.index}
                      </span>
                      <span className="font-display text-[17px] font-medium truncate">
                        {layer.name}
                      </span>
                    </div>
                    <span className="font-mono tabular-nums text-[12px] text-[#94A3B8] whitespace-nowrap shrink-0">
                      {layer.elevationOffset}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active layer technical specification card */}
            <div className="spatial-glass rounded-2xl p-6 lg:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h3 className="font-display text-[22px] font-medium text-[#F4F6F9]">
                    {activeLayer.name}
                  </h3>
                  <span
                    className="font-mono tabular-nums text-[12px]"
                    style={{ color: accentHex }}
                  >
                    {activeLayer.elevationOffset}
                  </span>
                </div>

                <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#CBD5E1] mb-6">
                  {activeLayer.summary}
                </p>

                <div className="space-y-2.5 text-[13px] pb-6 mb-6 border-b border-white/[0.08]">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <span className="text-[#94A3B8]">Primary Material</span>
                    <span className="text-[#F4F6F9] sm:text-right">
                      {activeLayer.material}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <span className="text-[#94A3B8]">Performance Spec</span>
                    <span className="text-[#F4F6F9] sm:text-right">
                      {activeLayer.performance}
                    </span>
                  </div>
                </div>
              </div>

              {/* 4-point tabular architectural data */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                {activeLayer.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-[12px] text-[#94A3B8] mb-0.5">
                      {metric.label}
                    </div>
                    <div className="font-mono tabular-nums text-[18px] font-medium text-[#F4F6F9]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
