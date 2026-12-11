"use client";

import GraphChart from "@/components/dashboard/graphChart/GraphChart";
import PieChartCard from "@/components/pages/analytics/PieChartCard";
import StatisticsGraph from "@/components/pages/analytics/StatisticsChart";
import { TrendingUp } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Analytics</h2>
          <p className="mt-1 text-sm text-gray-500">
            Track your dashboard performance and statistics.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-green-600">
          <TrendingUp size={18} />
          Performance Overview
        </div>
      </div>

      <GraphChart />

      <div className="grid gap-6 lg:grid-cols-2">
        <StatisticsGraph/>
        <PieChartCard/>
      </div>
    </div>
  );
}
