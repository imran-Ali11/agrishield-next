export interface CropWithRelations {
  id: number;
  nameEn: string;
  nameUr: string;
  scientificName: string;
  sowingTime: string;
  harvestingTime: string;
  waterRequirement: string;
  expectedYield: string;
  fertilizers: {
    id: number;
    name: string;
    quantityPerAcre: string;
    applicationStage: string;
  }[];
  diseases: {
    id: number;
    name: string;
    symptoms: string;
    recommendedTreatment: string;
  }[];
  marketRates: {
    id: number;
    marketCity: string;
    pricePerMaund: number;
    rateDate: string;
  }[];
}

export interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  rainProbability: number;
  condition: string;
  isDemo?: boolean;
}

export interface VoiceKBEntry {
  keywords_en: string[];
  keywords_ur: string[];
  answer_en: string;
  answer_ur: string;
}

export interface FarmerSession {
  id: number;
  fullName: string;
  email: string;
  province: string;
  city?: string | null;
}
