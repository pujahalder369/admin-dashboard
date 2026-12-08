"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { chartData } from "@/components/data/ChartData";

const GraphChart = () => {
  return (
    <div className="mt-6 space-y-5">
      <Card className="ring-0! border border-gray-300">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Analytics for this Year</CardTitle>
          <CardDescription>
            Visitors, page views and amount per month
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart width={1100} height={350} data={chartData}>
                <Line
                  type="monotone"
                  dataKey="UV"
                  stroke="#8884d8"
                  strokeWidth={3}
                  activeDot={{ r: 7 }}
                />
                <Line
                  type="monotone"
                  dataKey="PV"
                  stroke="#82ca9d"
                  strokeWidth={3}
                  activeDot={{ r: 7 }}
                />
                <Line
                  type="monotone"
                  dataKey="Amount"
                  stroke="#ff7300"
                  strokeWidth={3}
                  activeDot={{ r: 7 }}
                />
                <CartesianGrid stroke="#ccc" strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis dataKey="" />
                <Tooltip />
                <Legend />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GraphChart;
