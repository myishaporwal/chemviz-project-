export interface EquipmentRow {
  equipment_name: string;
  type: string;
  flowrate: number;
  pressure: number;
  temperature: number;
}

export interface UploadHistory {
  id: string;
  filename: string;
  timestamp: Date;
  rowCount: number;
  data: EquipmentRow[];
}

export interface SummaryStats {
  totalEquipment: number;
  avgFlowrate: number;
  avgPressure: number;
  avgTemperature: number;
  typeDistribution: Record<string, number>;
  minFlowrate: number;
  maxFlowrate: number;
  minPressure: number;
  maxPressure: number;
  minTemperature: number;
  maxTemperature: number;
}

export function computeStats(data: EquipmentRow[]): SummaryStats {
  if (data.length === 0) {
    return {
      totalEquipment: 0,
      avgFlowrate: 0, avgPressure: 0, avgTemperature: 0,
      typeDistribution: {},
      minFlowrate: 0, maxFlowrate: 0,
      minPressure: 0, maxPressure: 0,
      minTemperature: 0, maxTemperature: 0,
    };
  }

  const flowrates = data.map(d => d.flowrate);
  const pressures = data.map(d => d.pressure);
  const temperatures = data.map(d => d.temperature);

  const typeDistribution: Record<string, number> = {};
  data.forEach(d => {
    typeDistribution[d.type] = (typeDistribution[d.type] || 0) + 1;
  });

  return {
    totalEquipment: data.length,
    avgFlowrate: flowrates.reduce((a, b) => a + b, 0) / data.length,
    avgPressure: pressures.reduce((a, b) => a + b, 0) / data.length,
    avgTemperature: temperatures.reduce((a, b) => a + b, 0) / data.length,
    typeDistribution,
    minFlowrate: Math.min(...flowrates),
    maxFlowrate: Math.max(...flowrates),
    minPressure: Math.min(...pressures),
    maxPressure: Math.max(...pressures),
    minTemperature: Math.min(...temperatures),
    maxTemperature: Math.max(...temperatures),
  };
}
