import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { ChartData } from '../../types/netflix';

interface MonthlyAreaChartProps {
  data: ChartData[];
}

export default function MonthlyAreaChart({ data }: MonthlyAreaChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-netflix-text-secondary">
        No data available
      </div>
    );
  }

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 60 }}
        >
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="name"
            angle={-45}
            textAnchor="end"
            tick={{ fill: '#B3B3B3', fontSize: 10 }}
            tickLine={{ stroke: '#2F2F2F' }}
            axisLine={{ stroke: '#2F2F2F' }}
            height={60}
          />
          <YAxis
            tick={{ fill: '#B3B3B3', fontSize: 12 }}
            tickLine={{ stroke: '#2F2F2F' }}
            axisLine={{ stroke: '#2F2F2F' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#181818',
              border: '1px solid #2F2F2F',
              borderRadius: '8px',
            }}
            itemStyle={{ color: '#FFFFFF' }}
          />
          <Area
            type="monotone"
            dataKey="value"
            name="Additions"
            stroke="#F59E0B"
            fill="url(#colorGradient)"
            strokeWidth={2}
            animationDuration={1000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
