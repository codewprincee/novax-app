"use client";

import {
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

interface GrowthLineChartProps {
    data: {
        date: string;
        followers: number;
        impressions: number;
    }[];
}

export function GrowthLineChart({ data }: GrowthLineChartProps) {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                    dy={10}
                />
                <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                    width={50}
                    tickFormatter={(value) => {
                        if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
                        return value;
                    }}
                />
                <Tooltip
                    content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                            return (
                                <div className="rounded-lg border bg-card p-3 shadow-lg">
                                    <p className="text-sm font-medium mb-2">{label}</p>
                                    {payload.map((entry, index) => (
                                        <p key={index} className="text-xs text-muted-foreground">
                                            {entry.name}: <span className="font-semibold text-foreground">{entry.value?.toLocaleString()}</span>
                                        </p>
                                    ))}
                                </div>
                            );
                        }
                        return null;
                    }}
                />
                <Line
                    type="monotone"
                    dataKey="followers"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: "hsl(var(--primary))" }}
                />
                <Line
                    type="monotone"
                    dataKey="impressions"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: "#8b5cf6" }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}
