'use client';

import React from 'react';
import { Cloud, Thermometer, Droplets, TrendingUp, BookOpen, AlertCircle, Info } from 'lucide-react';

interface ReportViewProps {
  report: {
    date: string;
    report: string;
    weather: {
      temperature: number;
      humidity: number;
      condition: string;
    };
    prices: Array<{
      commodity: string;
      name:string;
      price: number;
      unit: string;
      market: string;
    }>;
    articles: Array<{
      title: string;
      link: string;
      content: string;
    }>;
  };
}

export const ReportView: React.FC<ReportViewProps> = ({ report }) => {
  // Simple markdown processor (for bold, headers, lists)
  const formatText = (text?: string) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => {
      if (line.startsWith('# ')) return <h2 key={i} className="text-xl font-bold mt-4 mb-2 text-emerald-800">{line.replace('# ', '')}</h2>;
      if (line.startsWith('**')) return <p key={i} className="font-bold text-emerald-900 mt-2">{line.replace(/\*\*/g, '')}</p>;
      if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc text-emerald-950">{line.replace('- ', '')}</li>;
      if (line.trim() === '') return <div key={i} className="h-2" />;
      return <p key={i} className="mb-1 text-emerald-950">{line}</p>;
    });
  };

  if (!report) {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-emerald-100 text-center text-gray-500">
        Loading report data...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6 bg-white shadow-xl rounded-2xl border border-emerald-100 mb-10 pb-16">
      <header className="mb-6 border-b border-emerald-50 pb-4">
        <h1 className="text-2xl md:text-3xl font-black text-emerald-900 leading-tight">
          Mushroom Intelligence Report
        </h1>
        <p className="text-emerald-600 font-medium mt-1">
          Prayagraj • {report?.date ? new Date(report.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'N/A'}
        </p>
      </header>

      {/* Weather Section */}
      <section className="bg-emerald-50/50 p-4 rounded-xl mb-6 flex items-center justify-around border border-emerald-100">
        <div className="flex flex-col items-center">
          <Thermometer className="text-orange-500 mb-1" size={24} />
          <span className="text-lg font-bold text-emerald-900">{report?.weather?.temperature ?? '--'}°C</span>
          <span className="text-xs text-emerald-600 uppercase font-bold tracking-wider">Temp</span>
        </div>
        <div className="h-10 w-px bg-emerald-200" />
        <div className="flex flex-col items-center">
          <Droplets className="text-blue-500 mb-1" size={24} />
          <span className="text-lg font-bold text-emerald-900">{report?.weather?.humidity ?? '--'}%</span>
          <span className="text-xs text-emerald-600 uppercase font-bold tracking-wider">Humidity</span>
        </div>
        <div className="h-10 w-px bg-emerald-200" />
        <div className="flex flex-col items-center">
          <Cloud className="text-emerald-500 mb-1" size={24} />
          <span className="text-sm font-bold text-emerald-900 capitalize text-center leading-tight">
            {report?.weather?.condition ?? 'N/A'}
          </span>
          <span className="text-xs text-emerald-600 uppercase font-bold tracking-wider">Sky</span>
        </div>
      </section>

      {/* Market Prices */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="text-emerald-600" size={20} />
          <h3 className="text-lg font-bold text-emerald-900">Mandi Price Tracking</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {report?.prices && report.prices.length > 0 ? (
            report.prices.map((item, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg border border-emerald-100 shadow-sm flex flex-col items-center justify-center text-center">
                <span className="text-sm font-semibold text-emerald-800">{item?.name ?? 'Unknown'}</span>
                <span className="text-lg font-black text-emerald-900">₹{item?.price ?? '--'}{item?.unit ?? ''}</span>
                <span className="text-[10px] text-emerald-500 uppercase">{item?.market ?? 'Local'} Market</span>
              </div>
            ))
          ) : (
            <p className="col-span-2 text-center text-gray-500 italic py-4">No price data available for today.</p>
          )}
        </div>
      </section>

      {/* AI Advice Summary */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4 bg-emerald-900 text-white px-3 py-1.5 rounded-lg inline-flex">
          <BookOpen size={16} />
          <h3 className="text-sm font-bold uppercase tracking-wider">AI Farming Intelligence</h3>
        </div>
        <div className="text-emerald-950 leading-relaxed text-sm md:text-base space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
          {formatText(report?.report)}
        </div>
      </section>

      {/* Research Articles Section */}
      {report?.articles && report.articles.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Info className="text-emerald-600" size={20} />
            <h3 className="text-lg font-bold text-emerald-900">Agriculture Research & News</h3>
          </div>
          <div className="space-y-4">
            {report.articles.map((article, idx) => (
              <a 
                key={idx} 
                href={article?.link ?? '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block p-4 rounded-xl border border-emerald-100 bg-emerald-50/30 hover:bg-emerald-50 transition-colors group"
              >
                <h4 className="font-bold text-emerald-900 group-hover:text-emerald-700 mb-1 leading-snug">
                  {article?.title ?? 'Untiteld Article'}
                </h4>
                <p className="text-xs text-emerald-700 line-clamp-2 italic mb-2">
                  {article?.content ?? 'No preview available.'}
                </p>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1">
                  Read Full Article →
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      <footer className="mt-8 pt-6 border-t border-emerald-50 flex items-center gap-3 text-emerald-600 italic text-xs">
        <Info size={14} />
        <p>This report is generated daily at 10 PM IST based on live market and weather data.</p>
      </footer>
    </div>
  );
};
