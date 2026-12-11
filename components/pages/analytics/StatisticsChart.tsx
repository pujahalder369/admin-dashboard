"use client";

import { monthlyOrders } from '@/components/data/ChartData'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const StatisticsGraph = () => {
  return (
    <Card className="ring-0! border border-gray-300">
          <CardHeader>
            <CardTitle>Monthly Orders</CardTitle>
            <p className="text-sm text-gray-500">Monthly order statistics</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyOrders}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
  )
}

export default StatisticsGraph
