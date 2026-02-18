"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Activity, Beaker, AlertTriangle, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();

  // MOCK DATA: Represents the extracted profile from Module 1
  const patientProfile = {
    name: "Zeeshan Hussain",
    overallStatus: "High Sensitivity",
    genes: [
      { name: "CYP2D6", status: "Ultra-Rapid Metabolizer", risk: "Overdose Risk", color: "text-orange-600", bg: "bg-orange-50" },
      { name: "DPYD", status: "Poor Metabolizer", risk: "Critical Toxicity", color: "text-red-600", bg: "bg-red-50" },
      { name: "SLCO1B1", status: "Normal Function", risk: "Safe", color: "text-green-600", bg: "bg-green-50" },
      { name: "HLA-B*57:01", status: "Positive", risk: "Severe Allergy", color: "text-red-600", bg: "bg-red-50" },
    ]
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
            <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-700 font-medium">
              <Zap size={20} /> Patient Profile
            </button>
            <button 
              onClick={() => router.push('/analysis')}
              className="w-full flex items-center gap-3 p-3 rounded-lg text-slate-500 hover:bg-slate-100 transition"
            >
              <Beaker size={20} /> Drug Analysis
            </button>
          </nav>
        </div>
        <div className="p-4 bg-slate-100 rounded-xl text-xs text-slate-500">
          Source: CPIC v4.2 Guidelines
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <main className="flex-1 p-10">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Genetic Risk Summary</h2>
            <p className="text-slate-500">Welcome back, {patientProfile.name}. Here is your genomic baseline.</p>
          </div>
          <button 
            onClick={() => router.push('/analysis')}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
          >
            Start Drug Check <ArrowRight size={18} />
          </button>
        </header>

        {/* MODULE 8: Overall Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {patientProfile.genes.map((gene, idx) => (
            <div key={idx} className={`p-6 rounded-2xl border border-white shadow-sm ${gene.bg}`}>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{gene.name}</p>
              <h4 className={`text-lg font-bold mb-2 ${gene.color}`}>{gene.status}</h4>
              <div className="flex items-center gap-1 text-sm font-medium opacity-80">
                {gene.risk === "Safe" ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                {gene.risk}
              </div>
            </div>
          ))}
        </div>

        {/* MODULE 5: Gene Variant Viewer (Detailed Section) */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Detailed Gene Variant Data</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-sm uppercase border-b">
                  <th className="pb-4 font-medium">Gene Name</th>
                  <th className="pb-4 font-medium">Variant Detected</th>
                  <th className="pb-4 font-medium">Biological Effect</th>
                  <th className="pb-4 font-medium">Actionability</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-b last:border-0">
                  <td className="py-4 font-bold">CYP2D6</td>
                  <td className="py-4 text-slate-500">*1/*1xN</td>
                  <td className="py-4 italic">High Enzyme Expression</td>
                  <td className="py-4"><span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">Monitor Dose</span></td>
                </tr>
                <tr className="border-b last:border-0">
                  <td className="py-4 font-bold">DPYD</td>
                  <td className="py-4 text-slate-500">*2A/*2A</td>
                  <td className="py-4 italic">Total Enzyme Deficiency</td>
                  <td className="py-4"><span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">Avoid Certain Chemo</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}