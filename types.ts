export interface Yacht {
  id: string;
  name: string;
  model: string;
  location: 'Ilhabela' | 'Guarujá' | 'Santos' | 'Ubatuba' | 'Guarapiranga';
  listingType: 'charter' | 'sale';
  pricePerDay?: number;
  salePrice?: number;
  year?: number;
  capacity: number;
  imageUrl: string;
  specs: {
    length: string;
    cabins: number;
    crew: number;
    engine?: string;
  };
  features: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface WeatherData {
  time: string;
  waveHeight: number;
  windSpeed: number;
}