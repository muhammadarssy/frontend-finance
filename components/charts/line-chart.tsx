"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface LineChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}

interface LineChartProps {
  data: LineChartData[];
  dataKey: string;
  height?: number;
  color?: string;
}

export function LineChartComponent({
  data,
  dataKey,
  height = 300,
  color = "#000000",
}: LineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis
          dataKey="name"
          stroke="var(--text-secondary)"
          style={{ fontSize: "12px" }}
        />
        <YAxis
          stroke="var(--text-secondary)"
          style={{ fontSize: "12px" }}
          tickFormatter={(value) => value.toLocaleString()}
        />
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
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          dot={{ fill: color, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
