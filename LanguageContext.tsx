import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'pt';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    'nav.fleet': 'Fleet',
    'nav.destinations': 'Destinations',
    'nav.services': 'Services',
    'nav.membership': 'Membership',
    'nav.contact': 'Contact Broker',
    'nav.mode_charter': 'Charter',
    'nav.mode_sales': 'Buy',
    'hero.badge': 'Discover the Litoral Paulista',
    'hero.title': 'Unforgettable Experiences',
    'hero.subtitle': 'on the Water',
    'hero.desc': 'Luxury yacht charters in Ilhabela, Guarujá, and beyond. Tailored itineraries, professional crews, and pristine waters awaiting you.',
    'search.placeholder': 'Search boat model...',
    'weather.title': 'Sea Conditions',
    'weather.subtitle': 'Litoral Paulista Forecast',
    'weather.wave': 'Wave Height',
    'weather.wind': 'Wind Speed',
    'weather.sunny': 'SUNNY',
    'yachts.title': 'Available Yachts',
    'yachts.title_sale': 'Yachts For Sale',
    'yachts.no_results': 'No yachts found for this selection.',
    'yachts.clear': 'Clear Filters',
    'card.per_day': 'per day',
    'card.sale_price': 'Price',
    'card.year': 'Year',
    'card.engine': 'Engine',
    'card.guests': 'Guests',
    'card.cabins': 'Cabins',
    'card.more': 'more',
    'card.suggest_itinerary': 'Suggest Itinerary',
    'card.hide_itinerary': 'Hide Itinerary',
    'card.book': 'Book Now',
    'card.contact_broker': 'Contact Broker',
    'card.ai_title': '✨ AI Suggested Day',
    'card.loading_itinerary': 'Generating exclusive itinerary...',
    'chat.placeholder': 'Ask about yachts or routes...',
    'chat.welcome': 'Hello, I am Marina, your luxury yacht concierge. How may I assist you with your charter or purchase in São Paulo today?',
    'chat.title': 'Marina Concierge',
    'chat.online': 'Online',
    'footer.rights': '© 2024. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.contact': 'Contact',
    'why.title': 'Why Charter with SP Yachts?',
    'why.desc': "We provide an exclusive gateway to Brazil's hidden coastal gems. From private chefs to curated itineraries, every detail is handled by our expert team.",
    'why.verified': 'Verified Fleet',
    'why.verified_desc': 'Inspected for safety & luxury',
    'why.premium': 'Premium Service',
    'why.premium_desc': '24/7 Concierge support',
    'why.local': 'Local Experts',
    'why.local_desc': 'Best spots in SP coastline'
  },
  pt: {
    'nav.fleet': 'Frota',
    'nav.destinations': 'Destinos',
    'nav.services': 'Serviços',
    'nav.membership': 'Membros',
    'nav.contact': 'Falar com Broker',
    'nav.mode_charter': 'Alugar',
    'nav.mode_sales': 'Comprar',
    'hero.badge': 'Descubra o Litoral Paulista',
    'hero.title': 'Experiências Inesquecíveis',
    'hero.subtitle': 'no Mar',
    'hero.desc': 'Aluguel de iates de luxo em Ilhabela, Guarujá e região. Roteiros personalizados, tripulação profissional e águas cristalinas esperando por você.',
    'search.placeholder': 'Buscar modelo...',
    'weather.title': 'Condições do Mar',
    'weather.subtitle': 'Previsão Litoral Paulista',
    'weather.wave': 'Altura das Ondas',
    'weather.wind': 'Vel. do Vento',
    'weather.sunny': 'ENSOLARADO',
    'yachts.title': 'Iates Disponíveis',
    'yachts.title_sale': 'Lanchas à Venda',
    'yachts.no_results': 'Nenhum iate encontrado para esta seleção.',
    'yachts.clear': 'Limpar Filtros',
    'card.per_day': 'por dia',
    'card.sale_price': 'Valor',
    'card.year': 'Ano',
    'card.engine': 'Motor',
    'card.guests': 'Convidados',
    'card.cabins': 'Cabines',
    'card.more': 'mais',
    'card.suggest_itinerary': 'Sugerir Roteiro',
    'card.hide_itinerary': 'Ocultar Roteiro',
    'card.book': 'Reservar Agora',
    'card.contact_broker': 'Falar com Broker',
    'card.ai_title': '✨ Roteiro Sugerido via IA',
    'card.loading_itinerary': 'Gerando roteiro exclusivo...',
    'chat.placeholder': 'Pergunte sobre iates ou rotas...',
    'chat.welcome': 'Olá, eu sou a Marina, sua concierge de iates de luxo. Como posso ajudar com seu charter ou compra em São Paulo hoje?',
    'chat.title': 'Concierge Marina',
    'chat.online': 'Online',
    'footer.rights': '© 2024. Todos os direitos reservados.',
    'footer.privacy': 'Política de Privacidade',
    'footer.terms': 'Termos de Uso',
    'footer.contact': 'Contato',
    'why.title': 'Por que navegar com a SP Yachts?',
    'why.desc': 'Oferecemos um portal exclusivo para as joias costeiras escondidas do Brasil. De chefs particulares a roteiros curados, cada detalhe é cuidado por nossa equipe.',
    'why.verified': 'Frota Verificada',
    'why.verified_desc': 'Inspecionada para segurança e luxo',
    'why.premium': 'Serviço Premium',
    'why.premium_desc': 'Suporte Concierge 24/7',
    'why.local': 'Experts Locais',
    'why.local_desc': 'Melhores pontos do litoral'
  }
};

export const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
});

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Simple language detection logic
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('pt')) {
      setLanguage('pt');
    }
  }, []);

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);