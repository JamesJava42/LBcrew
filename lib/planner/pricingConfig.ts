import type { UnitSize, ServiceCore, CleaningAddon, JunkVolume, FloorLevel, AccessMethod, ParkingType, Timeline } from "./types";

export const UNIT_SIZE_LABELS: Record<UnitSize, string> = {
  studio: "Studio",
  "1_bedroom": "1 Bedroom",
  "2_bedroom": "2 Bedrooms",
  "3_bedroom": "3 Bedrooms",
  "4_plus": "4+ Bedrooms / Entire House",
};

// Baseline ranges in cents
export const TOTAL_TURNOVER_BASELINE: Partial<Record<UnitSize, { low: number; high: number } | "custom">> = {
  studio: { low: 39900, high: 49900 },
  "1_bedroom": { low: 49900, high: 64900 },
  "2_bedroom": { low: 64900, high: 84900 },
  "3_bedroom": "custom",
  "4_plus": "custom",
};

export const CLEANING_ONLY_BASELINE: Partial<Record<UnitSize, { low: number; high: number } | "custom">> = {
  studio: { low: 19900, high: 24900 },
  "1_bedroom": { low: 24900, high: 32900 },
  "2_bedroom": { low: 34900, high: 44900 },
  "3_bedroom": { low: 44900, high: 59900 },
  "4_plus": "custom",
};

export const JUNK_ONLY_BASELINE: Partial<Record<JunkVolume, { low: number; high: number } | "custom">> = {
  single_item: { low: 9900, high: 14900 },
  small_accumulation: { low: 19900, high: 29900 },
  quarter_truck: { low: 27900, high: 39900 },
  half_truck: { low: 44900, high: 64900 },
  full_cleanout: "custom",
  none: { low: 0, high: 0 },
};

export const ADDON_IMPACTS: Record<CleaningAddon, { low: number; high: number; label: string; description: string; icon: string }> = {
  oven: {
    low: 3500, high: 3500,
    label: "Interior Oven Deep Scrub",
    description: "Baked-on grease requires specialized heavy-duty treatments.",
    icon: "flame",
  },
  fridge: {
    low: 2500, high: 2500,
    label: "Interior Refrigerator Sanitization",
    description: "Includes shelf removal, deep cleaning, and odor treatment.",
    icon: "thermometer",
  },
  cabinets: {
    low: 3500, high: 3500,
    label: "Interior Cabinet / Drawer Wipe-out",
    description: "Recommended for crumbs, shelf liner adhesive, spice spills, and dust.",
    icon: "grid",
  },
  blinds_tracks: {
    low: 5000, high: 5000,
    label: "Blinds & Detailed Window Tracks",
    description: "Covers individual blind dusting and window track grime removal.",
    icon: "sliders",
  },
  pet_hair: {
    low: 5000, high: 5000,
    label: "Pet Hair Remediation",
    description: "Extra vacuum passes and static brushes for baseboards and tracks.",
    icon: "dog",
  },
  heavy_soil: {
    low: 7500, high: 17500,
    label: "Heavy Soil / Extreme Build-up",
    description: "Select if kitchens or bathrooms show heavy grease, lime, staining, or long-term buildup.",
    icon: "alert-triangle",
  },
};

export const JUNK_VOLUME_OPTIONS: Array<{
  value: JunkVolume;
  label: string;
  description: string;
  rangeImpact: string;
  low: number;
  high: number;
  custom: boolean;
}> = [
  {
    value: "single_item",
    label: "Single Curbside-Style Item",
    description: "One mattress, one couch, or a few boxes left behind.",
    rangeImpact: "+$99 – $149",
    low: 9900,
    high: 14900,
    custom: false,
  },
  {
    value: "small_accumulation",
    label: "Small In-Unit Accumulation",
    description: "Trash bags, small appliances, closet debris, scattered items.",
    rangeImpact: "+$199 – $299",
    low: 19900,
    high: 29900,
    custom: false,
  },
  {
    value: "quarter_truck",
    label: "1/4 Truckload",
    description: "Similar to a pickup truck bed packed with furniture or boxes.",
    rangeImpact: "+$279 – $399",
    low: 27900,
    high: 39900,
    custom: false,
  },
  {
    value: "half_truck",
    label: "1/2 Truckload",
    description: "Bedroom set plus living room items — substantial furniture volume.",
    rangeImpact: "+$449 – $649",
    low: 44900,
    high: 64900,
    custom: false,
  },
  {
    value: "full_cleanout",
    label: "Full Unit Cleanout / Heavy Debris",
    description: "Hoarding conditions, complete abandoned contents, or major estate clearouts.",
    rangeImpact: "Custom Quote",
    low: 0,
    high: 0,
    custom: true,
  },
];

// Logistics impacts in cents
export const LOGISTICS_IMPACTS = {
  floor: {
    "1st": { low: 0, high: 0, custom: false },
    "2nd": { low: 2500, high: 5000, custom: false },
    "3rd": { low: 5000, high: 9000, custom: false },
    "4th_plus": { low: 10000, high: 10000, custom: true },
  } as Record<FloorLevel, { low: number; high: number; custom: boolean }>,
  access: {
    elevator: { low: 0, high: 2500, custom: false },
    stairs_only: { low: 0, high: 0, custom: false },
  } as Record<AccessMethod, { low: number; high: number; custom: boolean }>,
  parking: {
    driveway_loading: { low: 0, high: 0 },
    street_parking: { low: 2500, high: 5000 },
    loading_dock: { low: 0, high: 0 },
  } as Record<ParkingType, { low: number; high: number }>,
  timeline: {
    standard: { low: 0, high: 0 },
    urgent: { low: 5000, high: 5000 },
  } as Record<Timeline, { low: number; high: number }>,
};
