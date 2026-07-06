import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { ChartData } from '../../types/netflix';

interface RatingBarChartProps {
  data: ChartData[];
}

export default function RatingBarChart({ data }: RatingBarChartProps) {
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
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 60 }}>
          <XAxis
            dataKey="name"
            tick={{ fill: '#B3B3B3', fontSize: 11 }}
            tickLine={{ stroke: '#2F2F2F' }}
            axisLine={{ stroke: '#2F2F2F' }}
            angle={-45}
            textAnchor="end"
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
          <Bar
            dataKey="value"
            name="Count"
            fill="#5642C1"
            radius={[4, 4, 0, 0]}
            animationDuration={1000}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
