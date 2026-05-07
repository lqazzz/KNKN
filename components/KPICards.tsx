'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { KPIMetric } from '@/lib/dashboard-types';

interface KPICardsProps {
  metrics: KPIMetric[];
}

export function KPICards({ metrics }: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, idx) => (
        <div key={idx} className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-foreground/70 text-sm">{metric.label}</p>
              <p className="text-2xl font-bold text-foreground mt-2">{metric.value}</p>
            </div>
            <div
              className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${
                metric.trend === 'up'
                  ? 'bg-green-500/10 text-green-500'
                  : metric.trend === 'down'
                    ? 'bg-red-500/10 text-red-500'
                    : 'bg-foreground/10 text-foreground/70'
              }`}
            >
              {metric.trend === 'up' && <TrendingUp className="w-4 h-4" />}
              {metric.trend === 'down' && <TrendingDown className="w-4 h-4" />}
              {metric.trend === 'stable' && <Minus className="w-4 h-4" />}
              {Math.abs(metric.change)}%
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
