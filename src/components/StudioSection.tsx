import { useState } from 'react';
import { LAYER_IMAGES } from '../data/habitatData';

export default function StudioSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="studio"
      className="py-24 lg:py-32 bg-[#06080B] border-t border-white/[0.07]"
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Atrium Visual */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-white/[0.08] min-h-[360px] lg:min-h-[480px] bg-[#0B0F16]">
            {!imgFailed ? (
              <img
                src={LAYER_IMAGES.interiorAtrium}
                alt="Sculpted fluid white interior living atrium overlooking the ocean horizon through frameless smart glass"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#94A3B8] text-sm p-12">
                Living Atrium Interior Monograph
              </div>
            )}
          </div>

          {/* Studio Monograph Copy */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-[13px] font-medium text-[#94A3B8] mb-3">
                03. Studio Practice
              </p>
              <h2
                className="font-display font-medium tracking-[-0.02em] text-[#F4F6F9] leading-[1.08] mb-6"
                style={{
                  fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                Fluid coastal geometry engineered for silence and longevity.
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#CBD5E1] mb-8 max-w-[48ch]">
                Every SOLARIS-ARCH residence is parametrically sculpted to its
                exact cliff bathymetry, prevailing salt winds, and solar path.
                By uniting triple-curved electrochromic glass with subterranean
                geothermal regulation, living spaces open completely to the sea
                without mechanical clutter.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-t border-white/[0.08] text-[14px]">
              <div className="py-4 flex justify-between gap-4">
                <span className="text-[#94A3B8]">Design Studios</span>
                <span className="text-[#F4F6F9] text-right">
                  Zurich · Big Sur · Reykjavik
                </span>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="text-[#94A3B8]">Structural Warranty</span>
                <span className="font-mono tabular-nums text-[#F4F6F9]">
                  120 Years
                </span>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="text-[#94A3B8]">Commission Cap</span>
                <span className="text-[#F4F6F9] text-right">
                  6 Coastal Sites Annually
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
