import React from 'react';
import { DeviceConfig } from '../types';
import { Info, Server, Activity, Shield, Monitor } from 'lucide-react';

interface Props {
  device: DeviceConfig;
  onChange: (id: string, newCount: number) => void;
}

const getIcon = (type: string) => {
  if (type.includes('Firewall')) return <Shield className="w-5 h-5 text-emerald-400" />;
  if (type.includes('Server')) return <Server className="w-5 h-5 text-blue-400" />;
  if (type.includes('HMI') || type.includes('Workstation')) return <Monitor className="w-5 h-5 text-orange-400" />;
  if (type.includes('PLC')) return <Activity className="w-5 h-5 text-purple-400" />;
  return <Info className="w-5 h-5 text-slate-400" />;
};

export const DeviceInput: React.FC<Props> = ({ device, onChange }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4 hover:border-slate-600 transition-colors group">
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <div className="p-2 bg-slate-900 rounded-md group-hover:bg-slate-800 transition-colors">
          {getIcon(device.type)}
        </div>
        <div>
          <h3 className="font-medium text-slate-200">{device.type}</h3>
          <p className="text-xs text-slate-400">{device.description}</p>
          <p className="text-xs text-emerald-500/80 mt-1">~{device.avgEps} EPS/dev</p>
        </div>
      </div>
      
      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        <label className="text-xs text-slate-500 uppercase font-bold tracking-wider mr-2 hidden sm:block">Count</label>
        <input
          type="number"
          min="0"
          value={device.count}
          onChange={(e) => onChange(device.id, parseInt(e.target.value) || 0)}
          className="w-24 bg-slate-900 border border-slate-600 text-white rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-right font-mono"
        />
      </div>
    </div>
  );
};
