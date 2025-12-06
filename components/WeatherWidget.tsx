import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { MOCK_WEATHER_DATA } from '../constants';
import { useLanguage } from '../LanguageContext';

const WeatherWidget: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-serif font-bold text-navy-900">{t('weather.title')}</h3>
          <p className="text-sm text-slate-500">{t('weather.subtitle')}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-navy-900">26°C</div>
          <div className="text-xs text-amber-500 font-semibold">{t('weather.sunny')}</div>
        </div>
      </div>
      
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={MOCK_WEATHER_DATA}
            margin={{
              top: 5,
              right: 0,
              left: -20,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{fontSize: 12, fill: '#64748b'}} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{fontSize: 12, fill: '#64748b'}} 
            />
            <Tooltip 
              contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              itemStyle={{color: '#1e293b', fontSize: '12px'}}
              labelStyle={{color: '#64748b', fontSize: '11px', marginBottom: '4px'}}
            />
            <Area 
              type="monotone" 
              dataKey="waveHeight" 
              name={t('weather.wave') + " (m)"}
              stroke="#3b82f6" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorWave)" 
            />
            <Area 
              type="monotone" 
              dataKey="windSpeed" 
              name={t('weather.wind') + " (knots)"}
              stroke="#fbbf24" 
              strokeWidth={2}
              fill="none" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center gap-4 text-xs text-slate-500 justify-center">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span> {t('weather.wave')}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-amber-400"></span> {t('weather.wind')}
        </span>
      </div>
    </div>
  );
};

export default WeatherWidget;
