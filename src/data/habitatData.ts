export type DaylightPresetId = 'dawn' | 'noon' | 'night';

export interface DaylightPreset {
  id: DaylightPresetId;
  label: string;
  sliderValue: number;
  timeLabel: string;
  solarAngle: string;
  colorTemp: string;
  accentHex: string;
  accentRgb: string;
  glassOpacityLabel: string;
  description: string;
  image: string;
}

export const DAYLIGHT_PRESETS: DaylightPreset[] = [
  {
    id: 'dawn',
    label: 'Golden Dawn',
    sliderValue: 0,
    timeLabel: '06:18',
    solarAngle: '11° East',
    colorTemp: '3,200 K',
    accentHex: '#F2B872',
    accentRgb: '242, 184, 114',
    glassOpacityLabel: '24% Amber Tint',
    description:
      'Low coastal rays wake the east-facing electrochromic ribs, shifting glazing to warm diffusion while passive thermal mass absorbs morning energy.',
    image: '/src/assets/images/villa_golden_dawn_1797925995266.jpg',
  },
  {
    id: 'noon',
    label: 'High Noon',
    sliderValue: 50,
    timeLabel: '12:42',
    solarAngle: '74° Zenith',
    colorTemp: '5,800 K',
    accentHex: '#8ED4FA',
    accentRgb: '142, 212, 250',
    glassOpacityLabel: '68% Solar Shield',
    description:
      'Overhead solar irradiance engages maximum photovoltaic harvesting across the double-curved shell while attenuating glare by 72%.',
    image: '/src/assets/images/villa_high_noon_1797925997999.jpg',
  },
  {
    id: 'night',
    label: 'Bioluminescent Night',
    sliderValue: 100,
    timeLabel: '23:15',
    solarAngle: '-38° Horizon',
    colorTemp: '6,900 K Ambient',
    accentHex: '#45E0CC',
    accentRgb: '69, 224, 204',
    glassOpacityLabel: '08% Clear Starlight',
    description:
      'Curved canopy glass opens to near-zero opacity for unobstructed night skies as low-kelvin interior coves balance the bioluminescent surf below.',
    image: '/src/assets/images/villa_bioluminescent_night_1797925997251.jpg',
  },
];

export const LAYER_IMAGES = {
  glassShell: '/src/assets/images/villa_high_noon_1797925997999.jpg',
  interiorAtrium: '/src/assets/images/villa_interior_atrium_1797926047251.jpg',
  oceanTerrace: '/src/assets/images/villa_ocean_terrace_1797925999073.jpg',
  nightAtmosphere: '/src/assets/images/villa_bioluminescent_night_1797925997251.jpg',
};

export type ArchLayerId = 'shell' | 'atrium' | 'terrace' | 'climate';

export interface ArchLayerSpec {
  id: ArchLayerId;
  index: string;
  name: string;
  shortName: string;
  elevationOffset: string;
  summary: string;
  material: string;
  performance: string;
  metrics: { label: string; value: string }[];
  hotspotPosition: { x: number; y: number };
  baseZ: number;
}

export const ARCH_LAYERS: ArchLayerSpec[] = [
  {
    id: 'shell',
    index: '01',
    name: 'Smart Glass Shell',
    shortName: 'Glass Shell',
    elevationOffset: '+9.4 m',
    summary:
      'Double-curved laminated electrochromic glazing fused over carbon-reinforced white architectural ribs. Transitions from crystal transparency to deep solar shielding in 1.8 seconds.',
    material: 'Low-iron triple-laminated perovskite solar glass',
    performance: '0.08 – 0.92 dynamic visible transmittance',
    metrics: [
      { label: 'Glazing Span', value: '640 m²' },
      { label: 'Peak Solar Yield', value: '38.4 kW' },
      { label: 'Wind Rating', value: '240 km/h' },
      { label: 'U-Value', value: '0.52 W/m²K' },
    ],
    hotspotPosition: { x: 64, y: 34 },
    baseZ: 105,
  },
  {
    id: 'atrium',
    index: '02',
    name: 'Sculpted Living Atrium',
    shortName: 'Living Atrium',
    elevationOffset: '+4.2 m',
    summary:
      'Column-free organic floorplate cast in low-carbon basalt-white composite. Curved acoustic vaults frame 270-degree horizon sightlines without interrupting structural flow.',
    material: 'Honed monolithic travertine & bio-resin composite',
    performance: 'Zero structural columns across 18.6 m main clear span',
    metrics: [
      { label: 'Interior Area', value: '420 m²' },
      { label: 'Vault Height', value: '5.8 m' },
      { label: 'Acoustic Rating', value: '54 dB STC' },
      { label: 'Living Suites', value: '4 Suites' },
    ],
    hotspotPosition: { x: 34, y: 48 },
    baseZ: 35,
  },
  {
    id: 'terrace',
    index: '03',
    name: 'Infinity Ocean Terrace',
    shortName: 'Ocean Terrace',
    elevationOffset: '0.0 m Datum',
    summary:
      'Post-tensioned cantilevered deck anchoring a UV-filtered saltwater infinity basin directly above the basalt escarpment, calibrated to mirror coastal twilight and reduce wind shear.',
    material: 'Basalt-slate decking & curved marine acrylic weir',
    performance: '14.2 m unsupported coastal cantilever over cliff edge',
    metrics: [
      { label: 'Deck Footprint', value: '290 m²' },
      { label: 'Cantilever Reach', value: '14.2 m' },
      { label: 'Basin Volume', value: '68,000 L' },
      { label: 'Edge Drop', value: '360° Weir' },
    ],
    hotspotPosition: { x: 52, y: 66 },
    baseZ: -35,
  },
  {
    id: 'climate',
    index: '04',
    name: 'AI Climate Core',
    shortName: 'Climate Core',
    elevationOffset: '-6.5 m Bedrock',
    summary:
      'Subterranean closed-loop geothermal heat exchanger, seawater desalination chamber, and predictive solid-state battery vault anchored directly inside the coastal rock mass.',
    material: 'Titanium-lined boreholes & LFP solid-state storage rack',
    performance: 'Maintains 21.5 °C ± 0.4 °C indoor equilibrium year-round',
    metrics: [
      { label: 'Battery Reserve', value: '240 kWh' },
      { label: 'Borehole Depth', value: '95 m' },
      { label: 'Water Recovery', value: '94%' },
      { label: 'Off-Grid Buffer', value: '11 Days' },
    ],
    hotspotPosition: { x: 46, y: 52 },
    baseZ: -105,
  },
];

export type OrientationId = 'west' | 'south' | 'north';

export interface OrientationOption {
  id: OrientationId;
  label: string;
  bearing: string;
  solarBonus: number;
}

export const ORIENTATIONS: OrientationOption[] = [
  { id: 'west', label: 'West Horizon', bearing: '274° W', solarBonus: 1.0 },
  { id: 'south', label: 'South Zenith', bearing: '182° S', solarBonus: 1.14 },
  { id: 'north', label: 'North Fjord', bearing: '012° N', solarBonus: 0.88 },
];

export interface HabitatConfig {
  elevation: number; // 18 to 120 meters
  transparency: number; // 10 to 95 percent
  autonomy: number; // 60 to 100 percent
  orientation: OrientationId;
}

export interface BlueprintSummary {
  investmentMillions: number;
  foundationDepthM: number;
  dailySolarKwh: number;
  windRatingKmh: number;
  carbonOffsetTons: number;
  cantileverReachM: number;
  glazingUValue: number;
  batteryKwh: number;
  waterIndependenceDays: number;
  structuralClass: string;
  deliveryQuarter: string;
}

export function computeBlueprint(config: HabitatConfig): BlueprintSummary {
  const orientationObj =
    ORIENTATIONS.find((o) => o.id === config.orientation) ?? ORIENTATIONS[0];

  const elevationNorm = (config.elevation - 18) / (120 - 18);
  const transparencyNorm = (config.transparency - 10) / (95 - 10);
  const autonomyNorm = (config.autonomy - 60) / (100 - 60);

  const foundationDepthM = Math.round(14 + elevationNorm * 22 + autonomyNorm * 6);
  const cantileverReachM = Number((11.5 + (1 - elevationNorm * 0.25) * 4.5).toFixed(1));
  const dailySolarKwh = Math.round(
    (74 + autonomyNorm * 68 + (1 - transparencyNorm) * 18) * orientationObj.solarBonus
  );
  const windRatingKmh = Math.round(190 + elevationNorm * 85);
  const batteryKwh = Math.round(110 + autonomyNorm * 190);
  const carbonOffsetTons = Number((18.5 + autonomyNorm * 24.2).toFixed(1));
  const glazingUValue = Number((0.46 + transparencyNorm * 0.28).toFixed(2));
  const waterIndependenceDays = Math.round(4 + autonomyNorm * 14);

  const investmentMillions = Number(
    (
      6.4 +
      elevationNorm * 2.1 +
      transparencyNorm * 0.65 +
      autonomyNorm * 1.45
    ).toFixed(2)
  );

  const structuralClass =
    config.elevation >= 85
      ? 'High-Altitude Anchor III'
      : config.elevation >= 45
        ? 'Coastal Cantilever II'
        : 'Tidal Escarpment I';

  const deliveryQuarter = config.autonomy >= 90 || config.elevation >= 90 ? 'Q2 2029' : 'Q4 2028';

  return {
    investmentMillions,
    foundationDepthM,
    dailySolarKwh,
    windRatingKmh,
    carbonOffsetTons,
    cantileverReachM,
    glazingUValue,
    batteryKwh,
    waterIndependenceDays,
    structuralClass,
    deliveryQuarter,
  };
}

export interface SavedReservation {
  id: string;
  fullName: string;
  email: string;
  format: 'vr' | 'onsite';
  preferredDate: string;
  notes: string;
  config: HabitatConfig;
  summary: BlueprintSummary;
  submittedAt: string;
}
