"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Activity, Beaker, FileText, AlertCircle, CheckCircle, Info, Download } from 'lucide-react';

export default function AnalysisPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [result, setResult] = useState<any>(null);

  // MOCK LOGIC: Simulates Module 2 & 3 (Intelligence + Risk Engine)
  const handleSearch = () => {
    const query = searchQuery.toLowerCase();
    
    // Logic: If user searches for Codeine, trigger the known CYP2D6 risk
    if (query.includes('codeine')) {
      setResult({
        drug: "Codeine",
        riskLevel: "Critical",
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200",
        recommendation: "AVOID USE. Genetic profile indicates Ultra-Rapid Metabolism.",
        alternative: "Morphine or non-opioid analgesics",
        aiExplanation: "Your CYP2D6 gene is 'over-active.' It converts Codeine into Morphine far too quickly, which can lead to dangerously high blood levels and respiratory distress even at standard doses."
      });
    } else {
      setResult({
        drug: query.charAt(0).toUpperCase() + query.slice(1),
        riskLevel: "Safe",
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200",
        recommendation: "Standard clinical dosing is appropriate.",
        alternative: "None required",
        aiExplanation: "No high-risk genetic variants were found for this specific medication pathway. Your body should process this drug as expected."
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xl mb-10">
            <Activity /> PharmaGuard
          </div>
          <nav className="space-y-2">
            <button onClick={() => router.push('/dashboard')} className="w-full flex items-center gap-3 p-3 rounded-lg text-slate-500 hover:bg-slate-100 transition">
              <Activity size={20} /> Patient Profile
            </button>
            <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-700 font-medium">
              <Beaker size={20} /> Drug Analysis
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Analysis Area */}
      <main className="flex-1 p-10 max-w-5xl mx-auto">
        <header className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Drug-Gene Clinical Console</h2>
          <p className="text-slate-500">Search any medication to cross-reference with the patient's genetic markers.</p>
        </header>

        {/* MODULE 2: Drug Search System */}
        <div className="relative mb-12">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
            <Search size={24} />
          </div>
          <input 
            type="text"
            placeholder="Search drug (e.g., Codeine, Warfarin, Plavix)..."
            className="w-full p-6 pl-14 text-xl rounded-2xl border-none shadow-xl focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button 
            onClick={handleSearch}
            className="absolute right-3 top-3 bottom-3 px-8 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition"
          >
            Analyze
          </button>
        </div>

        {/* RESULTS SECTION (Module 3, 4, 6) */}
        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`p-8 rounded-3xl border-2 ${result.borderColor} ${result.bgColor} mb-8 shadow-sm`}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">Risk Assessment</h3>
                  <h2 className={`text-4xl font-black ${result.color}`}>{result.riskLevel} Risk</h2>
                </div>
                {result.riskLevel === "Critical" ? <AlertCircle className="text-red-500" size={48} /> : <CheckCircle className="text-green-500" size={48} />}
              </div>

              {/* MODULE 4: Clinical Recommendation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-200">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Recommendation</h4>
                  <p className="text-lg font-bold text-slate-800">{result.recommendation}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Safer Alternative</h4>
                  <p className="text-lg font-semibold text-blue-600">{result.alternative}</p>
                </div>
              </div>
            </div>

            {/* MODULE 6: Explainable AI Panel */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 mb-8">
              <div className="flex items-center gap-2 text-blue-600 font-bold mb-4">
                <Info size={20} /> Explainable AI Summary
              </div>
              <p className="text-slate-600 leading-relaxed text-lg italic">
                "{result.aiExplanation}"
              </p>
            </div>

            {/* MODULE 7: Downloadable Medical Report */}
            <button className="flex items-center justify-center gap-3 w-full p-6 border-2 border-slate-200 rounded-2xl text-slate-600 font-bold hover:bg-slate-100 transition">
              <Download size={20} /> Download Clinical Report (PDF)
            </button>
          </div>
        )}
      </main>
    </div>
  );
}