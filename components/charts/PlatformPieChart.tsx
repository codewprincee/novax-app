"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface PlatformPieChartProps {
    data: {
        name: string;
        value: number;
        color: string;
    }[];
}

export function PlatformPieChart({ data }: PlatformPieChartProps) {
    return (
        <ResponsiveContainer width="100%" height={200}>
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip
                    content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                            return (
                                <div className="rounded-lg border bg-card p-3 shadow-lg">
                                    <p className="text-sm font-medium">{payload[0].name}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Posts: <span className="font-semibold text-foreground">{payload[0].value}</span>
                                    </p>
                                </div>
                            );
                        }
                        return null;
                    }}
                />
            </PieChart>
        </ResponsiveContainer>
    );
}
