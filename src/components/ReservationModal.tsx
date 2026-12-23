import { useEffect, useState } from 'react';
import { X, CheckCircle2, Download } from 'lucide-react';
import {
  ORIENTATIONS,
  type BlueprintSummary,
  type HabitatConfig,
  type SavedReservation,
} from '../data/habitatData';
import { downloadBlueprintBrief } from './HabitatConfigurator';

interface ReservationModalProps {
  open: boolean;
  config: HabitatConfig;
  summary: BlueprintSummary;
  onClose: () => void;
  onConfirm: (reservation: SavedReservation) => void;
}

export default function ReservationModal({
  open,
  config,
  summary,
  onClose,
  onConfirm,
}: ReservationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState<'vr' | 'onsite'>('vr');
  const [preferredDate, setPreferredDate] = useState('2027-02-18');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<SavedReservation | null>(null);

  useEffect(() => {
    if (!open) {
      setConfirmed(null);
      setError('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const orientationLabel =
    ORIENTATIONS.find((o) => o.id === config.orientation)?.label ??
    'West Horizon';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');

    const reservation: SavedReservation = {
      id: `SOL-${String(Math.floor(1000 + Math.random() * 9000))}`,
      fullName: trimmedName,
      email: trimmedEmail,
      format,
      preferredDate,
      notes: notes.trim(),
      config: { ...config },
      summary: { ...summary },
      submittedAt: new Date().toISOString(),
    };
    setConfirmed(reservation);
    onConfirm(reservation);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04060A]/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={onClose}
    >
      <div
        className="spatial-glass-strong relative w-full max-w-[600px] max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-[#CBD5E1] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!confirmed ? (
          <>
            <p className="text-[12px] text-[#94A3B8] mb-2">
              Private Architectural Consultation
            </p>
            <h2
              id="reservation-modal-title"
              className="font-display text-[26px] font-medium text-[#F4F6F9] leading-tight mb-5 pr-10"
            >
              Reserve a private viewing
            </h2>

            {/* Active configured blueprint summary */}
            <div className="mb-6 py-4 border-y border-white/[0.1] grid grid-cols-2 sm:grid-cols-4 gap-4 text-[12px]">
              <div>
                <div className="text-[#94A3B8]">Elevation</div>
                <div className="font-mono tabular-nums text-[#F4F6F9] mt-0.5">
                  {config.elevation} m
                </div>
              </div>
              <div>
                <div className="text-[#94A3B8]">Glass Tint</div>
                <div className="font-mono tabular-nums text-[#F4F6F9] mt-0.5">
                  {config.transparency}% VLT
                </div>
              </div>
              <div>
                <div className="text-[#94A3B8]">Autonomy</div>
                <div className="font-mono tabular-nums text-[#F4F6F9] mt-0.5">
                  {config.autonomy}%
                </div>
              </div>
              <div>
                <div className="text-[#94A3B8]">Estimate</div>
                <div className="font-mono tabular-nums text-[#F4F6F9] mt-0.5">
                  ${summary.investmentMillions.toFixed(2)}M
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-[12px] text-[#CBD5E1] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Elena Vance"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.14] text-[14px] text-[#F4F6F9] placeholder:text-[#64748B] focus:outline-none focus:border-white/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-email"
                    className="block text-[12px] text-[#CBD5E1] mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.14] text-[14px] text-[#F4F6F9] placeholder:text-[#64748B] focus:outline-none focus:border-white/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-[12px] text-[#CBD5E1] mb-1.5">
                    Viewing format
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-white/[0.04] rounded-lg border border-white/[0.1]">
                    <button
                      type="button"
                      onClick={() => setFormat('vr')}
                      className={`py-2 text-[12px] font-medium rounded-md transition-colors cursor-pointer ${
                        format === 'vr'
                          ? 'bg-white/[0.16] text-white'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      Spatial VR
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormat('onsite')}
                      className={`py-2 text-[12px] font-medium rounded-md transition-colors cursor-pointer ${
                        format === 'onsite'
                          ? 'bg-white/[0.16] text-white'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      On-Site Survey
                    </button>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-[12px] text-[#CBD5E1] mb-1.5"
                  >
                    Preferred date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.14] text-[14px] text-[#F4F6F9] focus:outline-none focus:border-white/50"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-[12px] text-[#CBD5E1] mb-1.5"
                >
                  Site coordinates or notes (optional)
                </label>
                <textarea
                  id="res-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={`${orientationLabel} cliff parcel, preferred arrival window...`}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.14] text-[14px] text-[#F4F6F9] placeholder:text-[#64748B] focus:outline-none focus:border-white/50 resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] text-[#FCA5A5]">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[12px] text-[#94A3B8]">
                  Saved locally for this session
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-[13px] text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-[13px] font-medium text-[#06080B] bg-[#F4F6F9] hover:bg-white rounded-full transition-colors cursor-pointer"
                  >
                    Confirm Viewing
                  </button>
                </div>
              </div>
            </form>
          </>
        ) : (
          <div className="py-4">
            <div className="w-11 h-11 rounded-full bg-white/[0.08] flex items-center justify-center mb-5">
              <CheckCircle2 className="w-5 h-5 text-[#F4F6F9]" aria-hidden="true" />
            </div>
            <h2
              id="reservation-modal-title"
              className="font-display text-[26px] font-medium text-[#F4F6F9] mb-2"
            >
              Viewing request recorded
            </h2>
            <p className="text-[14px] text-[#CBD5E1] leading-[1.6] mb-6">
              Thank you, {confirmed.fullName}. Your{' '}
              {confirmed.format === 'vr'
                ? 'Spatial VR walkthrough'
                : 'on-site coastal survey'}{' '}
              for <span className="font-mono">{confirmed.preferredDate}</span>{' '}
              has been logged under reference{' '}
              <span className="font-mono text-white">{confirmed.id}</span>.
            </p>

            <div className="border-y border-white/[0.1] py-4 space-y-2 text-[13px] mb-6">
              <div className="flex justify-between gap-4">
                <span className="text-[#94A3B8]">Configured Profile</span>
                <span className="font-mono tabular-nums text-[#F4F6F9]">
                  {confirmed.config.elevation}m · {confirmed.config.transparency}% · {confirmed.config.autonomy}%
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#94A3B8]">Estimated Commission</span>
                <span className="font-mono tabular-nums text-[#F4F6F9]">
                  ${confirmed.summary.investmentMillions.toFixed(2)}M
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => downloadBlueprintBrief(confirmed.config, confirmed.summary)}
                className="inline-flex items-center gap-2 text-[13px] text-[#CBD5E1] hover:text-white cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Brief (.txt)
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-[13px] font-medium text-[#06080B] bg-[#F4F6F9] hover:bg-white rounded-full transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
