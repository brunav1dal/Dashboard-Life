'use client';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
export function CategoryChart({
  items,
}: {
  items: { name: string; value: number; color: string }[];
}) {
  return (
    <div
      className="chart"
      role="img"
      aria-label={items
        .map((i) => `${i.name}: ${Math.round(i.value)}%`)
        .join('; ')}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={items}
          layout="vertical"
          margin={{ left: 0, right: 28 }}
        >
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis
            type="category"
            dataKey="name"
            width={155}
            tick={{ fontSize: 13, fill: '#5c6470' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(v) => `${Number(v).toFixed(1)}%`}
            cursor={{ fill: '#f6f7f9' }}
          />
          <Bar
            dataKey="value"
            name="Progresso"
            radius={[0, 4, 4, 0]}
            barSize={11}
            background={{ fill: '#f2f3f6' }}
          >
            {items.map((i) => (
              <Cell key={i.name} fill={i.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
