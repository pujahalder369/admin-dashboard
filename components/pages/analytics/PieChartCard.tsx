"use client";

import { trafficData } from "@/components/data/ChartData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#9333ea"];

const PieChartCard = () => {
  return (
    <Card className="ring-0! border border-gray-300">
      <CardHeader>
        <CardTitle>Traffic Sources</CardTitle>
        <p className="text-sm text-gray-500">Where your visitors come from</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={trafficData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {trafficData?.map((entry, index) => (
                <Cell key={entry?.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default PieChartCard;
