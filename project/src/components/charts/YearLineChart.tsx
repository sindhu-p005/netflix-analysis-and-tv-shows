import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { ChartData } from '../../types/netflix';

interface YearLineChartProps {
  data: ChartData[];
}

export default function YearLineChart({ data }: YearLineChartProps) {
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
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 60 }}>
          <XAxis
            dataKey="name"
            angle={-45}
            textAnchor="end"
            tick={{ fill: '#B3B3B3', fontSize: 12 }}
            tickLine={{ stroke: '#2F2F2F' }}
            axisLine={{ stroke: '#2F2F2F' }}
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
          <Line
            type="monotone"
            dataKey="value"
            name="Titles Released"
            stroke="#E50914"
            strokeWidth={2}
            dot={{ fill: '#E50914', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 6, fill: '#E50914' }}
            animationDuration={1000}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
