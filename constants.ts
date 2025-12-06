import { Yacht, WeatherData } from './types';

export const MOCK_YACHTS: Yacht[] = [
  // CHARTER FLEET
  {
    id: 'y1',
    name: 'Ocean Queen',
    model: 'Azimut 60',
    location: 'Guarujá',
    listingType: 'charter',
    pricePerDay: 15000,
    capacity: 12,
    imageUrl: 'https://picsum.photos/id/211/800/600',
    specs: { length: '60ft', cabins: 3, crew: 2 },
    features: ['Jacuzzi', 'Flybridge', 'Sound System', 'Jet Ski included']
  },
  {
    id: 'y2',
    name: 'Blue Horizon',
    model: 'Ferretti 80',
    location: 'Ilhabela',
    listingType: 'charter',
    pricePerDay: 25000,
    capacity: 15,
    imageUrl: 'https://picsum.photos/id/429/800/600',
    specs: { length: '80ft', cabins: 4, crew: 3 },
    features: ['Chef on board', 'Stabilizers', 'Water toys', 'Cinema']
  },
  {
    id: 'y3',
    name: 'Sea Breeze',
    model: 'Intermarine 42',
    location: 'Santos',
    listingType: 'charter',
    pricePerDay: 4500,
    capacity: 10,
    imageUrl: 'https://picsum.photos/id/381/800/600',
    specs: { length: '42ft', cabins: 2, crew: 1 },
    features: ['BBQ Grill', 'Sunpad', 'Bluetooth Audio']
  },
  {
    id: 'y4',
    name: 'La Dolce Vita',
    model: 'Sunseeker 70',
    location: 'Ubatuba',
    listingType: 'charter',
    pricePerDay: 18000,
    capacity: 14,
    imageUrl: 'https://picsum.photos/id/184/800/600',
    specs: { length: '70ft', cabins: 3, crew: 2 },
    features: ['Hydraulic Platform', 'Seabob', 'WiFi', 'Bar']
  },
  {
    id: 'y5',
    name: 'Tropic Thunder',
    model: 'Schaefer 510',
    location: 'Ilhabela',
    listingType: 'charter',
    pricePerDay: 8000,
    capacity: 12,
    imageUrl: 'https://picsum.photos/id/28/800/600',
    specs: { length: '51ft', cabins: 3, crew: 1 },
    features: ['Flybridge', 'Gourmet Area', 'Stand-up Paddle']
  },
  {
    id: 'y6',
    name: 'Urban Oasis',
    model: 'Phantom 303',
    location: 'Guarapiranga',
    listingType: 'charter',
    pricePerDay: 3500,
    capacity: 9,
    imageUrl: 'https://images.unsplash.com/photo-1544116294-8149a4604975?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    specs: { length: '30ft', cabins: 1, crew: 1 },
    features: ['Sunset Tour', 'Sound System', 'Cooler', 'Wakeboard']
  },

  // SALES FLEET
  {
    id: 's1',
    name: 'Imperatore',
    model: 'Azimut 74 Solar',
    location: 'Guarujá',
    listingType: 'sale',
    salePrice: 12500000,
    year: 2019,
    capacity: 16,
    imageUrl: 'https://images.unsplash.com/photo-1605281317010-fe5ffe79ba02?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    specs: { length: '74ft', cabins: 4, crew: 3, engine: '2x MAN 1400HP' },
    features: ['Seakeeper', 'Hard Top', 'Hydraulic Platform', 'Low Engine Hours']
  },
  {
    id: 's2',
    name: 'Vivere',
    model: 'Schaefer 660',
    location: 'Santos',
    listingType: 'sale',
    salePrice: 9800000,
    year: 2022,
    capacity: 14,
    imageUrl: 'https://images.unsplash.com/photo-1621275471769-e6aa344546d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    specs: { length: '66ft', cabins: 4, crew: 2, engine: '2x Volvo IPS 1050' },
    features: ['Joystick Control', 'Teak Deck', 'Gourmet Stern', 'Full Warranty']
  },
  {
    id: 's3',
    name: 'Speedster',
    model: 'Focker 333 Gran Turismo',
    location: 'Guarapiranga',
    listingType: 'sale',
    salePrice: 750000,
    year: 2021,
    capacity: 12,
    imageUrl: 'https://images.unsplash.com/photo-1569263979104-865ab7dd8d17?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    specs: { length: '33ft', cabins: 1, crew: 0, engine: '2x Mercruiser 250HP' },
    features: ['Sound Upgrade', 'Trailer Included', 'Fresh Water Use Only']
  },
  {
    id: 's4',
    name: 'Bella Vita',
    model: 'Intermarine 60',
    location: 'Ilhabela',
    listingType: 'sale',
    salePrice: 5200000,
    year: 2014,
    capacity: 15,
    imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    specs: { length: '60ft', cabins: 3, crew: 2, engine: '2x MAN 900HP' },
    features: ['Retrofit 2023', 'New Electronics', 'Flybridge BBQ', 'Submersible Platform']
  }
];

export const MOCK_WEATHER_DATA: WeatherData[] = [
  { time: '08:00', waveHeight: 0.5, windSpeed: 10 },
  { time: '10:00', waveHeight: 0.7, windSpeed: 12 },
  { time: '12:00', waveHeight: 1.1, windSpeed: 15 },
  { time: '14:00', waveHeight: 1.3, windSpeed: 18 },
  { time: '16:00', waveHeight: 1.0, windSpeed: 14 },
  { time: '18:00', waveHeight: 0.8, windSpeed: 11 },
];