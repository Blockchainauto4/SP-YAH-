import React, { useState } from 'react';
import { Yacht } from '../types';
import { generateItinerary } from '../services/geminiService';
import { useLanguage } from '../LanguageContext';

interface YachtCardProps {
  yacht: Yacht;
}

const YachtCard: React.FC<YachtCardProps> = ({ yacht }) => {
  const { language, t } = useLanguage();
  const [showItinerary, setShowItinerary] = useState(false);
  const [itineraryHtml, setItineraryHtml] = useState<string>('');
  const [loadingItinerary, setLoadingItinerary] = useState(false);

  const isSale = yacht.listingType === 'sale';

  const handleGenerateItinerary = async () => {
    if (itineraryHtml) {
      setShowItinerary(!showItinerary);
      return;
    }
    setLoadingItinerary(true);
    setShowItinerary(true);
    // Use the current language from context
    const html = await generateItinerary(yacht.location, 'Full Day', language);
    setItineraryHtml(html);
    setLoadingItinerary(false);
  };

  // SEO: Dynamic Title and Description
  const seoTitle = language === 'pt' 
    ? `${isSale ? 'Venda' : 'Aluguel'}: ${yacht.name} (${yacht.model}) - ${yacht.location}, SP`
    : `${isSale ? 'For Sale' : 'Charter'}: ${yacht.name} (${yacht.model}) - ${yacht.location}, SP`;

  const seoDescription = language === 'pt'
    ? `${isSale ? 'Compre' : 'Alugue'} a lancha ${yacht.name} em ${yacht.location}. Modelo ${yacht.model}, capacidade para ${yacht.capacity} pessoas com ${yacht.specs.cabins} cabines. ${isSale ? `Ano: ${yacht.year}` : ''}. Preço: R$ ${(isSale ? yacht.salePrice : yacht.pricePerDay)?.toLocaleString('pt-BR')}.`
    : `${isSale ? 'Buy' : 'Charter'} the ${yacht.name} yacht in ${yacht.location}. ${yacht.model} model, capacity for ${yacht.capacity} guests. ${isSale ? `Year: ${yacht.year}` : ''}. Price: R$ ${(isSale ? yacht.salePrice : yacht.pricePerDay)?.toLocaleString('pt-BR')}.`;

  // SEO: Structured Data (JSON-LD)
  const structuredData = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": seoTitle,
    "description": seoDescription,
    "image": yacht.imageUrl,
    "sku": yacht.id,
    "brand": {
      "@type": "Brand",
      "name": yacht.model
    },
    "offers": {
      "@type": "Offer",
      "url": `https://spyachtcharter.com.br/${isSale ? 'sale' : 'charter'}/${yacht.id}`, 
      "priceCurrency": "BRL",
      "price": isSale ? yacht.salePrice : yacht.pricePerDay,
      "availability": "https://schema.org/InStock",
      "itemCondition": isSale ? "https://schema.org/UsedCondition" : "https://schema.org/NewCondition"
    }
  };

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col group relative">
      {/* Inject SEO Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      <div className="relative h-64 overflow-hidden">
        <img 
          src={yacht.imageUrl} 
          alt={seoTitle} 
          title={seoTitle}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          {isSale && (
            <span className="bg-gold-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wide shadow-sm">
              {language === 'pt' ? 'Venda' : 'For Sale'}
            </span>
          )}
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-navy-900 uppercase tracking-wide shadow-sm">
            {yacht.location}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-serif font-bold text-navy-900 group-hover:text-gold-600 transition-colors">{yacht.name}</h3>
            <p className="text-sm text-slate-500">{yacht.model}</p>
          </div>
          <div className="text-right">
             {isSale ? (
                <>
                  <p className="text-lg font-bold text-navy-900">R$ {(yacht.salePrice || 0).toLocaleString('pt-BR')}</p>
                  <p className="text-xs text-slate-400">{t('card.sale_price')}</p>
                </>
             ) : (
                <>
                  <p className="text-lg font-bold text-gold-600">R$ {(yacht.pricePerDay || 0).toLocaleString('pt-BR')}</p>
                  <p className="text-xs text-slate-400">{t('card.per_day')}</p>
                </>
             )}
          </div>
        </div>

        <div className="flex gap-4 my-4 text-xs text-slate-600 border-y border-slate-100 py-3">
          <div className="flex items-center gap-1" title={`${yacht.specs.length} Length`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            {yacht.specs.length}
          </div>
          
          {isSale && yacht.year && (
             <div className="flex items-center gap-1" title={`${yacht.year} Year`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                {yacht.year}
             </div>
          )}

          {!isSale && (
            <div className="flex items-center gap-1" title={`${yacht.capacity} Guests`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              {yacht.capacity}
            </div>
          )}
          
          <div className="flex items-center gap-1" title={`${yacht.specs.cabins} Cabins`}>
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
            {yacht.specs.cabins}
          </div>
        </div>
        
        {isSale && yacht.specs.engine && (
           <div className="mb-4 text-xs text-slate-500 flex items-center gap-1">
             <span className="font-bold">{t('card.engine')}:</span> {yacht.specs.engine}
           </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          {yacht.features.slice(0, 3).map((feature, idx) => (
            <span key={idx} className="bg-slate-50 text-slate-600 px-2 py-1 rounded-md text-xs border border-slate-200">
              {feature}
            </span>
          ))}
          {yacht.features.length > 3 && (
            <span className="bg-slate-50 text-slate-600 px-2 py-1 rounded-md text-xs border border-slate-200">
              +{yacht.features.length - 3} {t('card.more')}
            </span>
          )}
        </div>

        <div className="mt-auto space-y-2">
          {!isSale && (
            <button 
              onClick={handleGenerateItinerary}
              className="w-full py-2 px-4 rounded-lg border border-navy-900 text-navy-900 text-sm font-semibold hover:bg-navy-50 transition-colors flex justify-center items-center gap-2 group-hover:border-gold-600 group-hover:text-gold-600"
            >
              {showItinerary ? t('card.hide_itinerary') : t('card.suggest_itinerary')}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </button>
          )}
          <button className={`w-full py-2 px-4 rounded-lg text-white text-sm font-semibold transition-colors shadow-md hover:shadow-lg ${isSale ? 'bg-gold-600 hover:bg-gold-500' : 'bg-navy-900 hover:bg-navy-800'}`}>
            {isSale ? t('card.contact_broker') : t('card.book')}
          </button>
        </div>

        {/* AI Itinerary Section (Only for Charter) */}
        {showItinerary && !isSale && (
           <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200 text-sm animate-fadeIn">
             <h4 className="font-serif font-bold text-navy-900 mb-2 flex items-center gap-2">
               <span className="text-gold-500">✨</span> {t('card.ai_title')}
             </h4>
             {loadingItinerary ? (
               <div className="space-y-2">
                 <p className="text-xs text-slate-500 italic">{t('card.loading_itinerary')}</p>
                 <div className="h-2 bg-slate-200 rounded w-3/4 animate-pulse"></div>
                 <div className="h-2 bg-slate-200 rounded w-full animate-pulse"></div>
                 <div className="h-2 bg-slate-200 rounded w-5/6 animate-pulse"></div>
               </div>
             ) : (
               <div className="prose prose-sm text-slate-600" dangerouslySetInnerHTML={{__html: itineraryHtml}}></div>
             )}
           </div>
        )}
      </div>
    </article>
  );
};

export default YachtCard;