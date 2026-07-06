import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { ChartData } from '../../types/netflix';

interface GenreBarChartProps {
  data: ChartData[];
}

export default function GenreBarChart({ data }: GenreBarChartProps) {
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
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
        >
          <XAxis
            type="number"
            tick={{ fill: '#B3B3B3', fontSize: 12 }}
            tickLine={{ stroke: '#2F2F2F' }}
            axisLine={{ stroke: '#2F2F2F' }}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: '#B3B3B3', fontSize: 10 }}
            tickLine={{ stroke: '#2F2F2F' }}
            axisLine={{ stroke: '#2F2F2F' }}
            width={80}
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
            name="Titles"
            fill="#10B981"
            radius={[0, 4, 4, 0]}
            animationDuration={1000}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
