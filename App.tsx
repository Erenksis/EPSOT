import React, { useState, useEffect, useMemo } from 'react';
import { DeviceConfig, DEFAULT_DEVICE_CONFIGS, EPS_PACKAGES } from './types';
import { DeviceInput } from './components/DeviceInput';
import { ResultsPanel } from './components/ResultsPanel';
import { AIAnalyst } from './components/AIAnalyst';
import { ShieldCheck, LayoutGrid, RotateCcw } from 'lucide-react';

function App() {
  const [devices, setDevices] = useState<DeviceConfig[]>(DEFAULT_DEVICE_CONFIGS);

  const handleDeviceChange = (id: string, count: number) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, count } : d));
  };

  const handleReset = () => {
    setDevices(DEFAULT_DEVICE_CONFIGS);
  };

  const result = useMemo(() => {
    const totalEps = devices.reduce((acc, curr) => acc + (curr.count * curr.avgEps), 0);
    
    // Find next biggest package
    let recommendedPackage = EPS_PACKAGES.find(pkg => pkg >= totalEps);
    // If exceeds max package, just define a custom large one or keep growing
    if (!recommendedPackage) {
        recommendedPackage = Math.ceil(totalEps / 5000) * 5000; 
    }

    const breakdown = devices.map(d => ({
      name: d.type,
      value: d.count * d.avgEps
    }));

    return { totalEps, recommendedPackage, breakdown };
  }, [devices]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-blue-900/20">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">OT SOC <span className="text-slate-500">|</span> Calculator</h1>
              <p className="text-xs text-slate-400">EPS Estimation & Sizing Tool</p>
            </div>
          </div>
          
          <button 
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-white flex items-center gap-1 px-3 py-1.5 rounded-md hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Defaults
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            
            <div className="flex items-center gap-2 mb-4">
              <LayoutGrid className="w-5 h-5 text-blue-400" />
              <h2 className="text-xl font-semibold text-white">Infrastructure Inventory</h2>
            </div>

            <div className="grid gap-3">
              {devices.map(device => (
                <DeviceInput 
                  key={device.id} 
                  device={device} 
                  onChange={handleDeviceChange} 
                />
              ))}
            </div>

            {/* AI Section embedded in flow */}
            <AIAnalyst devices={devices} totalEps={result.totalEps} />
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-5 xl:col-span-4">
             <ResultsPanel result={result} devices={devices} />

             <div className="mt-6 p-4 rounded-lg bg-blue-950/20 border border-blue-900/50 text-sm text-blue-200/70">
                <p className="mb-2 font-semibold text-blue-200">Estimation Note:</p>
                <p>
                  Values are based on industry averages for standard "Availability & Integrity" monitoring levels. 
                  Deep packet inspection (DPI) or debug logging may increase EPS by 3-5x.
                </p>
             </div>
          </div>

        </div>
      </main>

      <footer className="border-t border-slate-900 mt-12 py-8 text-center">
        <p className="text-slate-600 text-sm">Designed for OT/ICS Security Operations Centers</p>
      </footer>
    </div>
  );
}

export default App;