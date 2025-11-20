export enum DeviceType {
  FIREWALL = 'Firewall',
  SWITCH = 'Switch/Router',
  SERVER = 'SCADA/App Server',
  WORKSTATION = 'Eng. Workstation',
  HMI = 'HMI Panels',
  PLC = 'PLC/RTU',
  HISTORIAN = 'Historian',
  IED = 'IED/Sensor'
}

export interface DeviceConfig {
  id: string;
  type: DeviceType;
  count: number;
  avgEps: number; // Average EPS per device
  description: string;
}

export interface EpsResult {
  totalEps: number;
  breakdown: { name: string; value: number }[];
  recommendedPackage: number;
}

// Standard multipliers based on industry averages for OT environments
// These are conservative estimates for "Standard" logging levels.
export const DEFAULT_DEVICE_CONFIGS: DeviceConfig[] = [
  { id: 'firewall', type: DeviceType.FIREWALL, count: 2, avgEps: 50, description: 'Perimeter and zones segmentation firewalls' },
  { id: 'switch', type: DeviceType.SWITCH, count: 10, avgEps: 15, description: 'Core and distribution switches' },
  { id: 'server', type: DeviceType.SERVER, count: 5, avgEps: 20, description: 'SCADA servers, Domain Controllers, AV Servers' },
  { id: 'workstation', type: DeviceType.WORKSTATION, count: 10, avgEps: 5, description: 'Engineering and Operator workstations' },
  { id: 'hmi', type: DeviceType.HMI, count: 20, avgEps: 1, description: 'Human Machine Interfaces (Logs typically low)' },
  { id: 'plc', type: DeviceType.PLC, count: 50, avgEps: 0.5, description: 'Programmable Logic Controllers (Critical alerts only)' },
  { id: 'historian', type: DeviceType.HISTORIAN, count: 1, avgEps: 10, description: 'Data historians (Database logs)' },
  { id: 'ied', type: DeviceType.IED, count: 0, avgEps: 0.2, description: 'Intelligent Electronic Devices' },
];

export const EPS_PACKAGES = [100, 250, 500, 1000, 2500, 5000, 10000, 25000];
