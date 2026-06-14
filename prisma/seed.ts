import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding AgriShield database...');

  // Languages
  const en = await prisma.language.upsert({
    where: { code: 'en' },
    update: {},
    create: { code: 'en', name: 'English' },
  });
  const ur = await prisma.language.upsert({
    where: { code: 'ur' },
    update: {},
    create: { code: 'ur', name: 'Urdu' },
  });

  // Sample farmers (plain text passwords for demo - will be hashed on register)
  const ali = await prisma.farmer.upsert({
    where: { email: 'ali@example.com' },
    update: {},
    create: {
      fullName: 'Ali Hassan',
      email: 'ali@example.com',
      password: 'ali12345', // NOTE: use bcrypt in production
      phone: '03001234567',
      province: 'Punjab',
      city: 'Lahore',
      settings: { create: { languageId: en.id, voiceEnabled: true, theme: 'light' } },
    },
  });

  const sana = await prisma.farmer.upsert({
    where: { email: 'sana@example.com' },
    update: {},
    create: {
      fullName: 'Sana Khan',
      email: 'sana@example.com',
      password: 'sana12345',
      phone: '03007654321',
      province: 'Sindh',
      city: 'Karachi',
      settings: { create: { languageId: ur.id, voiceEnabled: true, theme: 'light' } },
    },
  });

  // Crops with fertilizers, diseases, and market rates
  const cropsData = [
    {
      nameEn: 'Wheat', nameUr: 'گندم', scientificName: 'Triticum aestivum',
      sowingTime: 'October - December', harvestingTime: 'March - May',
      waterRequirement: '4-6 irrigations (approx. 350-450 mm total)', expectedYield: '40-50 maunds/acre',
      fertilizers: [
        { name: 'Urea (Nitrogen)', quantityPerAcre: '2 bags (100 kg)', applicationStage: 'Half at sowing, half at first irrigation' },
        { name: 'DAP (Phosphorus)', quantityPerAcre: '1 bag (50 kg)', applicationStage: 'At sowing time' },
      ],
      diseases: [
        { name: 'Rust (Yellow/Brown)', symptoms: 'Yellow-orange pustules on leaves and stems', recommendedTreatment: 'Spray Propiconazole or Tebuconazole based fungicide' },
        { name: 'Smut', symptoms: 'Black powdery spores replacing grains', recommendedTreatment: 'Use certified seed treated with Carboxin or Vitavax' },
      ],
      marketRates: [{ marketCity: 'Lahore', pricePerMaund: 3100, rateDate: new Date('2026-06-01') }],
    },
    {
      nameEn: 'Rice', nameUr: 'چاول', scientificName: 'Oryza sativa',
      sowingTime: 'May - July', harvestingTime: 'October - November',
      waterRequirement: 'Continuous flooding, 1200-1500 mm total', expectedYield: '40-60 maunds/acre',
      fertilizers: [
        { name: 'Urea (Nitrogen)', quantityPerAcre: '2.5 bags', applicationStage: 'Split in 3 doses: transplanting, tillering, panicle stage' },
        { name: 'DAP (Phosphorus)', quantityPerAcre: '1 bag', applicationStage: 'At transplanting' },
      ],
      diseases: [
        { name: 'Rice Blast', symptoms: 'Diamond-shaped lesions on leaves', recommendedTreatment: 'Spray Tricyclazole based fungicide' },
        { name: 'Bacterial Leaf Blight', symptoms: 'Water-soaked streaks turning yellow-white', recommendedTreatment: 'Use resistant varieties, avoid excess nitrogen, spray Copper-based bactericide' },
      ],
      marketRates: [{ marketCity: 'Larkana', pricePerMaund: 4200, rateDate: new Date('2026-06-01') }],
    },
    {
      nameEn: 'Cotton', nameUr: 'کپاس', scientificName: 'Gossypium hirsutum',
      sowingTime: 'April - June', harvestingTime: 'September - December',
      waterRequirement: '6-8 irrigations (approx. 700-900 mm total)', expectedYield: '20-30 maunds/acre',
      fertilizers: [
        { name: 'Urea (Nitrogen)', quantityPerAcre: '2.5 bags', applicationStage: 'Split doses at sowing, first and second irrigation' },
        { name: 'SOP (Potassium)', quantityPerAcre: '0.5 bag', applicationStage: 'At sowing' },
      ],
      diseases: [
        { name: 'Cotton Leaf Curl Virus (CLCV)', symptoms: 'Upward curling of leaves, thickened veins', recommendedTreatment: 'Control whitefly vector using Imidacloprid, use resistant varieties' },
        { name: 'Pink Bollworm', symptoms: 'Holes in bolls, rosette flowers', recommendedTreatment: 'Spray Emamectin Benzoate, use pheromone traps' },
      ],
      marketRates: [{ marketCity: 'Multan', pricePerMaund: 8500, rateDate: new Date('2026-06-01') }],
    },
    {
      nameEn: 'Sugarcane', nameUr: 'گنا', scientificName: 'Saccharum officinarum',
      sowingTime: 'February - April / September-October', harvestingTime: 'December - March',
      waterRequirement: '8-10 irrigations (approx. 1800-2200 mm total)', expectedYield: '600-800 maunds/acre',
      fertilizers: [
        { name: 'Urea (Nitrogen)', quantityPerAcre: '4 bags', applicationStage: 'Split into 3-4 doses throughout growth' },
        { name: 'DAP (Phosphorus)', quantityPerAcre: '1.5 bags', applicationStage: 'At planting' },
      ],
      diseases: [
        { name: 'Red Rot', symptoms: 'Reddish discoloration inside stalk with white patches', recommendedTreatment: 'Use disease-free setts, avoid waterlogging, apply Carbendazim' },
        { name: 'Smut (Whip Smut)', symptoms: 'Black whip-like structure from growing point', recommendedTreatment: 'Remove and burn infected plants, treat sets with fungicide' },
      ],
      marketRates: [{ marketCity: 'Faisalabad', pricePerMaund: 450, rateDate: new Date('2026-06-01') }],
    },
    {
      nameEn: 'Maize', nameUr: 'مکئی', scientificName: 'Zea mays',
      sowingTime: 'February - April / July-August', harvestingTime: 'June - July / October-November',
      waterRequirement: '4-6 irrigations (approx. 500-600 mm total)', expectedYield: '50-70 maunds/acre',
      fertilizers: [
        { name: 'Urea (Nitrogen)', quantityPerAcre: '2.5 bags', applicationStage: 'Split at sowing, knee-high stage' },
        { name: 'DAP (Phosphorus)', quantityPerAcre: '1 bag', applicationStage: 'At sowing' },
      ],
      diseases: [
        { name: 'Maize Stalk Borer', symptoms: 'Holes in stem, dead heart', recommendedTreatment: 'Spray Cypermethrin or use Trichogramma biocontrol' },
        { name: 'Downy Mildew', symptoms: 'White/yellow streaks on leaves, stunted growth', recommendedTreatment: 'Use resistant hybrids, seed treatment with Metalaxyl' },
      ],
      marketRates: [],
    },
    {
      nameEn: 'Mustard', nameUr: 'سرسوں', scientificName: 'Brassica juncea',
      sowingTime: 'September - November', harvestingTime: 'February - March',
      waterRequirement: '2-3 irrigations (approx. 250-300 mm total)', expectedYield: '15-20 maunds/acre',
      fertilizers: [
        { name: 'DAP (Phosphorus)', quantityPerAcre: '0.5 bag', applicationStage: 'At sowing' },
        { name: 'Urea (Nitrogen)', quantityPerAcre: '1 bag', applicationStage: 'At first irrigation' },
      ],
      diseases: [
        { name: 'Alternaria Blight', symptoms: 'Dark brown spots with concentric rings on leaves', recommendedTreatment: 'Spray Mancozeb based fungicide' },
      ],
      marketRates: [],
    },
    {
      nameEn: 'Gram/Chickpea', nameUr: 'چنا', scientificName: 'Cicer arietinum',
      sowingTime: 'October - November', harvestingTime: 'April - May',
      waterRequirement: 'Mostly rain-fed, 1-2 irrigations if needed', expectedYield: '15-20 maunds/acre',
      fertilizers: [
        { name: 'DAP (Phosphorus)', quantityPerAcre: '0.5 bag', applicationStage: 'At sowing (gram fixes its own nitrogen)' },
      ],
      diseases: [
        { name: 'Ascochyta Blight', symptoms: 'Dark lesions on leaves, stems and pods', recommendedTreatment: 'Spray Chlorothalonil or Mancozeb, use resistant varieties' },
      ],
      marketRates: [],
    },
    {
      nameEn: 'Barley', nameUr: 'جو', scientificName: 'Hordeum vulgare',
      sowingTime: 'October - December', harvestingTime: 'April - May',
      waterRequirement: '3-4 irrigations (approx. 300-350 mm total)', expectedYield: '25-35 maunds/acre',
      fertilizers: [
        { name: 'Urea (Nitrogen)', quantityPerAcre: '1.5 bags', applicationStage: 'Half at sowing, half at first irrigation' },
      ],
      diseases: [
        { name: 'Yellow Rust', symptoms: 'Yellow stripes of pustules on leaves', recommendedTreatment: 'Spray Propiconazole based fungicide' },
      ],
      marketRates: [],
    },
    {
      nameEn: 'Sunflower', nameUr: 'سورج مکھی', scientificName: 'Helianthus annuus',
      sowingTime: 'February - March / August', harvestingTime: 'May - June / November-December',
      waterRequirement: '4-5 irrigations (approx. 400-500 mm total)', expectedYield: '15-25 maunds/acre',
      fertilizers: [
        { name: 'DAP (Phosphorus)', quantityPerAcre: '1 bag', applicationStage: 'At sowing' },
        { name: 'Urea (Nitrogen)', quantityPerAcre: '1.5 bags', applicationStage: 'Split doses' },
      ],
      diseases: [
        { name: 'Sunflower Head Rot', symptoms: 'Soft rotting of flower head', recommendedTreatment: 'Spray Mancozeb, avoid overhead irrigation' },
      ],
      marketRates: [],
    },
    {
      nameEn: 'Potato', nameUr: 'آلو', scientificName: 'Solanum tuberosum',
      sowingTime: 'October - November / February', harvestingTime: 'January - February / May',
      waterRequirement: '6-8 irrigations (approx. 500-700 mm total)', expectedYield: '150-250 maunds/acre',
      fertilizers: [
        { name: 'DAP (Phosphorus)', quantityPerAcre: '2 bags', applicationStage: 'At planting' },
        { name: 'Urea (Nitrogen)', quantityPerAcre: '2 bags', applicationStage: 'Split doses during vegetative growth' },
      ],
      diseases: [
        { name: 'Late Blight', symptoms: 'Dark water-soaked spots on leaves and tubers', recommendedTreatment: 'Spray Mancozeb or Metalaxyl based fungicide' },
      ],
      marketRates: [{ marketCity: 'Karachi', pricePerMaund: 2800, rateDate: new Date('2026-06-01') }],
    },
    {
      nameEn: 'Tomato', nameUr: 'ٹماٹر', scientificName: 'Solanum lycopersicum',
      sowingTime: 'August - September / February-March', harvestingTime: 'November - January / May-June',
      waterRequirement: '8-10 irrigations (approx. 600-800 mm total)', expectedYield: '200-300 maunds/acre',
      fertilizers: [
        { name: 'DAP (Phosphorus)', quantityPerAcre: '1.5 bags', applicationStage: 'At transplanting' },
        { name: 'Urea (Nitrogen)', quantityPerAcre: '2 bags', applicationStage: 'Split doses every 3 weeks' },
      ],
      diseases: [
        { name: 'Early Blight', symptoms: 'Dark concentric ring spots on lower leaves', recommendedTreatment: 'Spray Chlorothalonil, remove infected leaves' },
      ],
      marketRates: [{ marketCity: 'Hyderabad', pricePerMaund: 3500, rateDate: new Date('2026-06-01') }],
    },
    {
      nameEn: 'Onion', nameUr: 'پیاز', scientificName: 'Allium cepa',
      sowingTime: 'September - October', harvestingTime: 'March - April',
      waterRequirement: '6-8 irrigations (approx. 400-500 mm total)', expectedYield: '150-200 maunds/acre',
      fertilizers: [
        { name: 'DAP (Phosphorus)', quantityPerAcre: '1.5 bags', applicationStage: 'At sowing' },
        { name: 'Urea (Nitrogen)', quantityPerAcre: '1.5 bags', applicationStage: 'Split doses' },
      ],
      diseases: [
        { name: 'Purple Blotch', symptoms: 'Purple-brown lesions on leaves', recommendedTreatment: 'Spray Mancozeb or Iprodione based fungicide' },
      ],
      marketRates: [],
    },
  ];

  for (const cropData of cropsData) {
    const { fertilizers, diseases, marketRates, ...crop } = cropData;
    const created = await prisma.crop.upsert({
      where: { id: cropsData.indexOf(cropData) + 1 },
      update: {},
      create: {
        ...crop,
        fertilizers: { create: fertilizers },
        diseases: { create: diseases },
        marketRates: { create: marketRates.map((r) => ({ ...r, pricePerMaund: r.pricePerMaund })) },
      },
    });
    console.log(`  ✅ ${created.nameEn}`);
  }

  // Demo weather data
  const weatherData = [
    { city: 'Lahore', temperature: 38.5, humidity: 45, windSpeed: 12, rainProbability: 20, condition: 'Sunny' },
    { city: 'Karachi', temperature: 33.0, humidity: 70, windSpeed: 18, rainProbability: 10, condition: 'Partly Cloudy' },
    { city: 'Multan', temperature: 41.0, humidity: 30, windSpeed: 8, rainProbability: 5, condition: 'Clear' },
    { city: 'Hyderabad', temperature: 35.0, humidity: 60, windSpeed: 15, rainProbability: 15, condition: 'Cloudy' },
  ];

  for (const w of weatherData) {
    await prisma.weather.create({ data: w });
  }

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
