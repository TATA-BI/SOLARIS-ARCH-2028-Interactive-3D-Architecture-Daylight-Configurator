import { useMemo, useState } from 'react';
import Header from './components/Header';
import DaylightHero from './components/DaylightHero';
import LayerExplorer from './components/LayerExplorer';
import HabitatConfigurator from './components/HabitatConfigurator';
import StudioSection from './components/StudioSection';
import ReservationModal from './components/ReservationModal';
import Footer from './components/Footer';
import {
  DAYLIGHT_PRESETS,
  computeBlueprint,
  type HabitatConfig,
  type SavedReservation,
} from './data/habitatData';

const STORAGE_KEY = 'solaris_arch_reservation_v1';

function loadSavedReservation(): SavedReservation | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedReservation;
  } catch {
    return null;
  }
}

export default function App() {
  const [daylightSlider, setDaylightSlider] = useState(0); // Start on dramatic Golden Dawn
  const [config, setConfig] = useState<HabitatConfig>({
    elevation: 54,
    transparency: 68,
    autonomy: 88,
    orientation: 'west',
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [lastReservation, setLastReservation] =
    useState<SavedReservation | null>(() => loadSavedReservation());

  const activePreset =
    daylightSlider < 28
      ? DAYLIGHT_PRESETS[0]
      : daylightSlider < 72
        ? DAYLIGHT_PRESETS[1]
        : DAYLIGHT_PRESETS[2];

  const summary = useMemo(() => computeBlueprint(config), [config]);

  const handleConfirmReservation = (reservation: SavedReservation) => {
    setLastReservation(reservation);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservation));
    } catch {
      // Ignore storage quota issues gracefully
    }
  };

  return (
    <div className="min-h-screen bg-[#06080B] text-[#F4F6F9]">
      <Header onOpenReservation={() => setModalOpen(true)} />

      <main>
        <DaylightHero
          sliderValue={daylightSlider}
          onSliderChange={setDaylightSlider}
          onOpenReservation={() => setModalOpen(true)}
        />

        {lastReservation && (
          <div className="bg-[#0B1018] border-b border-white/[0.08]">
            <div className="max-w-[1380px] mx-auto px-6 lg:px-10 py-3.5 flex flex-wrap items-center justify-between gap-4 text-[13px]">
              <p className="text-[#CBD5E1]">
                Saved viewing request{' '}
                <span className="font-mono text-white">
                  {lastReservation.id}
                </span>{' '}
                for {lastReservation.fullName}
                <span className="mx-2 text-white/30" aria-hidden="true">·</span>
                {lastReservation.format === 'vr'
                  ? 'Spatial VR'
                  : 'On-Site Survey'}{' '}
                on <span className="font-mono">{lastReservation.preferredDate}</span>
              </p>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white whitespace-nowrap cursor-pointer"
              >
                Update Request
              </button>
            </div>
          </div>
        )}

        <LayerExplorer
          accentHex={activePreset.accentHex}
          accentRgb={activePreset.accentRgb}
        />

        <HabitatConfigurator
          config={config}
          summary={summary}
          accentHex={activePreset.accentHex}
          accentRgb={activePreset.accentRgb}
          onChange={setConfig}
          onOpenReservation={() => setModalOpen(true)}
        />

        <StudioSection />
      </main>

      <Footer />

      <ReservationModal
        open={modalOpen}
        config={config}
        summary={summary}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirmReservation}
      />
    </div>
  );
}
