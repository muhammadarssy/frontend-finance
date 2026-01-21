"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface PieChartData {
  name: string;
  value: number;
  color?: string;
}

interface PieChartProps {
  data: PieChartData[];
  height?: number;
}

const COLORS = [
  "#000000",
  "#737373",
  "#a3a3a3",
  "#d4d4d4",
  "#525252",
  "#404040",
  "#262626",
  "#171717",
];

export function PieChartComponent({ data, height = 300 }: PieChartProps) {
  const chartData = data.map((item, index) => ({
    ...item,
    color: item.color || COLORS[index % COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) =>
            `${name} ${(percent * 100).toFixed(0)}%`
          }
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value: number) => value.toLocaleString()}
          contentStyle={{
            backgroundColor: "var(--background)",
            border: "1px solid var(--border)",
            borderRadius: "0",
            color: "var(--text-primary)",
          }}
          labelStyle={{ color: "var(--text-primary)" }}
        />
        <Legend
          wrapperStyle={{ color: "var(--text-primary)" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
