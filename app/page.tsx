'use client';

import { useEffect, useState } from 'react';
import { ReportView } from '@/components/report-view';
import { Loader2, RefreshCcw } from 'lucide-react';

export default function Home() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReport = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/report');
      if (!res.ok) {
        throw new Error('No report found for today yet.');
      }
      const data = await res.json();
      setReport(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <main className="min-h-screen bg-[#f8faf9] py-8 px-4">
      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-emerald-700">
          <Loader2 className="animate-spin mb-4" size={48} />
          <p className="font-semibold animate-pulse">Gathering Agriculture Intelligence...</p>
        </div>
      ) : error ? (
        <div className="max-w-md mx-auto text-center bg-white p-8 rounded-2xl shadow-lg border border-red-100">
          <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <RefreshCcw className="text-red-500" size={32} />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Report Not Available</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button 
            onClick={fetchReport}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg active:scale-95"
          >
            Retry Fetching
          </button>
        </div>
      ) : (
        report && <ReportView report={report} />
      )}
    </main>
  );
}
