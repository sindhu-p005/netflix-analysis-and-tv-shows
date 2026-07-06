import { type ReactNode } from 'react';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  color?: string;
}

export default function KPICard({ title, value, icon, color = '#E50914' }: KPICardProps) {
  return (
    <div className="kpi-card card-hover animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-netflix-text-secondary text-sm font-medium uppercase tracking-wide">
            {title}
          </p>
          <p className="text-3xl font-bold text-white mt-2" style={{ color }}>
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
        </div>
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          <div style={{ color }} className="w-7 h-7">
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}
