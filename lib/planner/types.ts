export type UnitSize =
  | "studio"
  | "1_bedroom"
  | "2_bedroom"
  | "3_bedroom"
  | "4_plus";

export type ServiceCore =
  | "total_turnover"
  | "cleaning_only"
  | "junk_only";

export type CleaningAddon =
  | "oven"
  | "fridge"
  | "cabinets"
  | "blinds_tracks"
  | "pet_hair"
  | "heavy_soil";

export type JunkVolume =
  | "single_item"
  | "small_accumulation"
  | "quarter_truck"
  | "half_truck"
  | "full_cleanout"
  | "none";

export type FloorLevel = "1st" | "2nd" | "3rd" | "4th_plus";
export type AccessMethod = "elevator" | "stairs_only";
export type ParkingType = "driveway_loading" | "street_parking" | "loading_dock";
export type Timeline = "standard" | "urgent";

export interface PropertyProfile {
  unitSize: UnitSize | null;
  bathrooms: number;
  unitEmpty: boolean | null;
  utilitiesOn: boolean | null;
}

export interface LogisticsInfo {
  floorLevel: FloorLevel | null;
  accessMethod: AccessMethod | null;
  parking: ParkingType[];
  timeline: Timeline | null;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  email: string;
  preferredContact: "sms" | "email" | "phone";
  zipCode: string;
  notes: string;
}

export interface EstimateResult {
  resultType: "ESTIMATE_RANGE" | "CUSTOM_QUOTE_REQUIRED" | "INVALID_SCOPE";
  lowCents: number;
  highCents: number;
  customReasons: string[];
  warnings: string[];
}

export interface PlannerState {
  currentStep: number;
  property: PropertyProfile;
  serviceCore: ServiceCore | null;
  cleaningAddons: CleaningAddon[];
  junkVolume: JunkVolume | null;
  logistics: LogisticsInfo;
  customer: CustomerInfo;
  photos: File[];
  acknowledgements: {
    nonBindingEstimate: boolean;
    photoReviewRequired: boolean;
    hiddenConditionsChangeOrder: boolean;
    hazardousMaterialsExcluded: boolean;
  };
  estimateResult: EstimateResult | null;
}

export const INITIAL_STATE: PlannerState = {
  currentStep: 1,
  property: {
    unitSize: null,
    bathrooms: 1,
    unitEmpty: null,
    utilitiesOn: null,
  },
  serviceCore: null,
  cleaningAddons: [],
  junkVolume: null,
  logistics: {
    floorLevel: null,
    accessMethod: null,
    parking: [],
    timeline: null,
  },
  customer: {
    name: "",
    phone: "",
    email: "",
    preferredContact: "sms",
    zipCode: "",
    notes: "",
  },
  photos: [],
  acknowledgements: {
    nonBindingEstimate: false,
    photoReviewRequired: false,
    hiddenConditionsChangeOrder: false,
    hazardousMaterialsExcluded: false,
  },
  estimateResult: null,
};
