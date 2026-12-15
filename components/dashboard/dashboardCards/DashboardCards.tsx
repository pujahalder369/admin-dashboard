"use client";

import { DashboardCardsProps } from "@/components/Type/type";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";


const DashboardCards = ({ data }: DashboardCardsProps) => {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {data?.map((item) => {
        const Icon = item?.icon;

        return (
          <Card key={item?.title} className="bg-gray-100 ring-0 border-2 border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium">
                {item?.title}
              </CardTitle>

              <Icon className="h-10 w-10 text-muted-foreground" />
            </CardHeader>

            <CardContent>
              <div className="text-4xl font-bold">{item?.value}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default DashboardCards;
