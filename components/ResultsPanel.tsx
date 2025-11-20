import React, { useMemo } from 'react';
import { EpsResult, DeviceConfig } from '../types';
import { Zap, Package, TrendingUp, Download } from 'lucide-react';
import { EpsChart } from './EpsChart';

interface Props {
  result: EpsResult;
  devices: DeviceConfig[];
}

export const ResultsPanel: React.FC<Props> = ({ result, devices }) => {
  
  const usagePercent = useMemo(() => {
    if (result.recommendedPackage === 0) return 0;
    return (result.totalEps / result.recommendedPackage) * 100;
  }, [result]);

  const handleExportCsv = () => {
    const csvRows = [
      ['OT SOC Sizing Estimator Report'],
      [`Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`],
      [''],
      ['Device Type', 'Count', 'Avg EPS/Dev', 'Total EPS', 'Description'],
      ...devices.filter(d => d.count > 0).map(d => [
        `"${d.type}"`,
        d.count,
        d.avgEps,
        d.count * d.avgEps,
        `"${d.description}"`
      ]),
      [''],
      ['TOTAL ESTIMATED EPS', '', '', result.totalEps],
      ['RECOMMENDED PACKAGE', '', '', result.recommendedPackage]
    ];

    // Add Byte Order Mark (BOM) for proper Excel UTF-8 handling (Turkish characters)
    const BOM = "\uFEFF";
    const csvContent = "data:text/csv;charset=utf-8," + BOM 
        + csvRows.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "ot_soc_eps_estimate.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl sticky top-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Zap className="text-yellow-400" />
          Estimation Summary
        </h2>
        <button 
          onClick={handleExportCsv}
          className="text-xs flex items-center gap-1 bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-md transition-colors border border-slate-600"
          title="Download CSV Report"
        >
          <Download className="w-3 h-3" />
          Export
        </button>
      </div>

      {/* Main Big Number */}
      <div className="text-center py-4 border-b border-slate-700 mb-6">
        <p className="text-slate-400 text-sm uppercase tracking-widest mb-1">Total Estimated Volume</p>
        <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          {result.totalEps.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span className="text-xl text-slate-500 font-normal">EPS</span>
        </div>
      </div>

      {/* Recommended Package */}
      <div className="bg-slate-900/80 rounded-lg p-4 mb-6 border border-blue-900/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
        <div className="flex justify-between items-center mb-2">
          <span className="flex items-center gap-2 text-blue-300 font-medium">
            <Package className="w-4 h-4" /> Recommended Tier
          </span>
          <span className="text-2xl font-bold text-white">{result.recommendedPackage.toLocaleString()} EPS</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${usagePercent > 90 ? 'bg-red-500' : 'bg-blue-500'}`}
            style={{ width: `${Math.min(usagePercent, 100)}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-1 text-xs text-slate-500">
          <span>0</span>
          <span>{usagePercent.toFixed(1)}% utilization</span>
          <span>{result.recommendedPackage.toLocaleString()}</span>
        </div>
      </div>

      {/* Chart */}
      <div className="mb-4">
         <h3 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> Source Breakdown
         </h3>
         <EpsChart data={result.breakdown} />
      </div>
    </div>
  );
};