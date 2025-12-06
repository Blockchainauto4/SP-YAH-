import React, { useState, useMemo } from 'react';
import { MOCK_YACHTS } from './constants';
import YachtCard from './components/YachtCard';
import ChatAssistant from './components/ChatAssistant';
import WeatherWidget from './components/WeatherWidget';
import { useLanguage } from './LanguageContext';

const App: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [listingMode, setListingMode] = useState<'charter' | 'sale'>('charter');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredYachts = useMemo(() => {
    return MOCK_YACHTS.filter(yacht => {
      const matchMode = yacht.listingType === listingMode;
      const matchLocation = selectedLocation === 'All' || yacht.location === selectedLocation;
      const matchSearch = yacht.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          yacht.model.toLowerCase().includes(searchTerm.toLowerCase());
      return matchMode && matchLocation && matchSearch;
    });
  }, [selectedLocation, searchTerm, listingMode]);

  // Get locations relevant to the current listing mode
  const locations = useMemo(() => {
    const relevantYachts = MOCK_YACHTS.filter(y => y.listingType === listingMode);
    return ['All', ...Array.from(new Set(relevantYachts.map(y => y.location)))];
  }, [listingMode]);

  return (
    <div className="min-h-screen font-sans text-slate-800">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <span className="text-3xl">⚓</span>
              <div>
                <h1 className="text-xl font-serif font-bold text-navy-900 leading-none">SP YACHTS</h1>
                <span className="text-[10px] tracking-widest uppercase text-gold-600 font-bold">Premier Charter</span>
              </div>
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
              <button 
                onClick={() => setListingMode('charter')}
                className={`transition-colors ${listingMode === 'charter' ? 'text-navy-900 font-bold border-b-2 border-gold-500' : 'hover:text-navy-900'}`}
              >
                {t('nav.mode_charter')}
              </button>
              <button 
                onClick={() => setListingMode('sale')}
                className={`transition-colors ${listingMode === 'sale' ? 'text-navy-900 font-bold border-b-2 border-gold-500' : 'hover:text-navy-900'}`}
              >
                {t('nav.mode_sales')}
              </button>
              <a href="#" className="hover:text-navy-900 transition-colors">{t('nav.destinations')}</a>
              <a href="#" className="hover:text-navy-900 transition-colors">{t('nav.membership')}</a>
            </div>
            <div className="flex items-center gap-4">
               {/* Language Switcher */}
              <div className="flex items-center bg-slate-100 rounded-full p-1 text-xs font-bold">
                <button 
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-full transition-all ${language === 'en' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-500 hover:text-navy-900'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => setLanguage('pt')}
                  className={`px-3 py-1 rounded-full transition-all ${language === 'pt' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-500 hover:text-navy-900'}`}
                >
                  PT
                </button>
              </div>

              <button className="bg-navy-900 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-navy-800 transition-colors shadow-lg shadow-navy-900/20 hidden sm:block">
                {t('nav.contact')}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-[500px] flex items-center justify-center text-center px-4 transition-all duration-500">
        <div className="absolute inset-0 z-0">
          <img 
            src={listingMode === 'charter' 
              ? "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
              : "https://images.unsplash.com/photo-1605281317010-fe5ffe79ba02?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
            }
            alt="Yacht Lifestyle"
            className="w-full h-full object-cover transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-navy-900/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-white/90 text-xs tracking-wider uppercase backdrop-blur-sm animate-fadeIn">
            {listingMode === 'charter' ? t('hero.badge') : 'SP Yacht Brokerage'}
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight drop-shadow-lg">
            {listingMode === 'charter' ? t('hero.title') : (language === 'pt' ? 'Seu Novo Iate' : 'Your New Yacht')} <br />
            <span className="text-gold-400 italic">
               {listingMode === 'charter' ? t('hero.subtitle') : (language === 'pt' ? 'Espera por Você' : 'Awaits You')}
            </span>
          </h2>
          <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto font-light">
            {listingMode === 'charter' 
              ? t('hero.desc') 
              : (language === 'pt' ? 'Consultoria especializada para compra de lanchas novas e seminovas.' : 'Expert consultancy for purchasing new and pre-owned yachts.')}
          </p>
          
          {/* Mobile Toggle inside Hero */}
          <div className="md:hidden flex justify-center mt-4">
             <div className="bg-white/20 backdrop-blur-md p-1 rounded-full flex">
                <button 
                  onClick={() => setListingMode('charter')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${listingMode === 'charter' ? 'bg-white text-navy-900 shadow-md' : 'text-white hover:bg-white/10'}`}
                >
                  {t('nav.mode_charter')}
                </button>
                <button 
                  onClick={() => setListingMode('sale')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${listingMode === 'sale' ? 'bg-gold-500 text-white shadow-md' : 'text-white hover:bg-white/10'}`}
                >
                  {t('nav.mode_sales')}
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-20 relative z-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Filters & Intro */}
          <div className="lg:col-span-2 space-y-8">
             <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
                  {locations.map(loc => (
                    <button
                      key={loc}
                      onClick={() => setSelectedLocation(loc)}
                      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                        selectedLocation === loc 
                          ? (listingMode === 'sale' ? 'bg-gold-500 text-white' : 'bg-navy-900 text-white') 
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
                <div className="relative w-full md:w-64">
                  <input
                    type="text"
                    placeholder={t('search.placeholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-900 focus:border-transparent text-sm"
                  />
                  <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
             </div>
          </div>
          
          {/* Weather Widget Component */}
          <div className="lg:col-span-1">
            <WeatherWidget />
          </div>
        </div>

        {/* Yacht Grid */}
        <div className="mb-8">
          <h3 className="text-2xl font-serif font-bold text-navy-900 mb-6 flex items-center gap-2">
            {listingMode === 'charter' ? t('yachts.title') : t('yachts.title_sale')} 
            <span className={`text-sm font-sans font-normal text-white px-2 py-1 rounded-full ${listingMode === 'sale' ? 'bg-gold-500' : 'bg-slate-500'}`}>
              {filteredYachts.length}
            </span>
          </h3>
          
          {filteredYachts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredYachts.map(yacht => (
                <YachtCard key={yacht.id} yacht={yacht} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <p className="text-slate-500 text-lg">{t('yachts.no_results')}</p>
              <button 
                onClick={() => {setSelectedLocation('All'); setSearchTerm('')}}
                className="mt-4 text-navy-900 font-bold hover:underline"
              >
                {t('yachts.clear')}
              </button>
            </div>
          )}
        </div>

        {/* Informational Section */}
        <div className="bg-navy-900 rounded-2xl p-8 md:p-16 text-center text-white relative overflow-hidden mb-12">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 50 Q 25 30 50 50 T 100 50 V 100 H 0 Z" fill="white" />
             </svg>
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-3xl font-serif font-bold mb-4">{t('why.title')}</h3>
            <p className="text-slate-300 mb-8 leading-relaxed">
              {t('why.desc')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl mb-2">🛡️</div>
                <h4 className="font-bold text-lg">{t('why.verified')}</h4>
                <p className="text-sm text-slate-400">{t('why.verified_desc')}</p>
              </div>
              <div>
                <div className="text-4xl mb-2">⭐</div>
                <h4 className="font-bold text-lg">{t('why.premium')}</h4>
                <p className="text-sm text-slate-400">{t('why.premium_desc')}</p>
              </div>
              <div>
                <div className="text-4xl mb-2">📍</div>
                <h4 className="font-bold text-lg">{t('why.local')}</h4>
                <p className="text-sm text-slate-400">{t('why.local_desc')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* SEO Text Block - Coastal */}
          <article className="prose prose-slate max-w-none text-slate-600 bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-serif font-bold text-navy-900 mb-4">
              {language === 'pt' ? 'Aluguel e Venda de Lanchas no Litoral de SP' : 'Yacht Charter & Sales in SP Coast'}
            </h2>
            <p className="mb-4 text-sm">
              {language === 'pt' 
                ? 'Descubra as melhores opções de aluguel e venda de lanchas em Guarujá, Ilhabela, Santos e Ubatuba. Nossa frota exclusiva oferece experiências únicas.'
                : 'Discover the best luxury yacht charter and sales options in Guarujá, Ilhabela, Santos, and Ubatuba. Our exclusive fleet offers unique experiences.'
              }
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-100 text-xs">
              <div>
                <h4 className="font-bold text-navy-900 mb-1">Guarujá</h4>
                <ul className="space-y-1 text-slate-500">
                  <li>Praia das Pitangueiras</li>
                  <li>Iporanga</li>
                  <li>Mar Casado</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-navy-900 mb-1">Ilhabela</h4>
                <ul className="space-y-1 text-slate-500">
                  <li>Praia do Curral</li>
                  <li>Saco do Eustáquio</li>
                  <li>Castelhanos</li>
                </ul>
              </div>
            </div>
          </article>

          {/* SEO Text Block - Guarapiranga */}
          <article className="prose prose-slate max-w-none text-slate-600 bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-serif font-bold text-navy-900 mb-4">
              {language === 'pt' ? 'Represa de Guarapiranga - SP Capital' : 'Guarapiranga Reservoir - SP City'}
            </h2>
            <p className="mb-4 text-sm">
              {language === 'pt'
                ? 'Fuja do trânsito e aproveite o aluguel de lanchas na Represa de Guarapiranga. Localizada na zona sul de São Paulo, é o destino perfeito para esportes náuticos.'
                : 'Escape the traffic with boat rentals in Guarapiranga Reservoir. Located in southern São Paulo city, it is the perfect destination for water sports.'
              }
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-100 text-xs">
              <div>
                <h4 className="font-bold text-navy-900 mb-1">{language === 'pt' ? 'Pontos de Interesse' : 'Points of Interest'}</h4>
                <ul className="space-y-1 text-slate-500">
                  <li>Solo Sagrado</li>
                  <li>Ilha dos Eucaliptos</li>
                  <li>Parque da Barragem</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-navy-900 mb-1">{language === 'pt' ? 'Clubes Náuticos' : 'Yacht Clubs'}</h4>
                <ul className="space-y-1 text-slate-500">
                  <li>Yacht Club Santo Amaro</li>
                  <li>SP Yacht Club</li>
                  <li>Yacht Club Paulista</li>
                </ul>
              </div>
            </div>
          </article>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-serif font-bold text-navy-900 text-lg">SP YACHTS</h4>
            <p className="text-slate-500 text-sm">{t('footer.rights')}</p>
          </div>
          <div className="flex gap-6 text-sm text-slate-600">
            <a href="#" className="hover:text-navy-900">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-navy-900">{t('footer.terms')}</a>
            <a href="#" className="hover:text-navy-900">{t('footer.contact')}</a>
          </div>
        </div>
      </footer>

      <ChatAssistant />
    </div>
  );
};

export default App;