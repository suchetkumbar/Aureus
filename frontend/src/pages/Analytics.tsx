import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, ComposedChart, Line, Area
} from 'recharts';

const MONTHLY_SPENDING = [
    { month: 'May', Housing: 1500, Food: 500, Transport: 200, Other: 300 },
    { month: 'Jun', Housing: 1500, Food: 550, Transport: 220, Other: 280 },
    { month: 'Jul', Housing: 1500, Food: 600, Transport: 250, Other: 400 },
    { month: 'Aug', Housing: 1500, Food: 580, Transport: 210, Other: 350 },
    { month: 'Sep', Housing: 1500, Food: 620, Transport: 300, Other: 450 },
    { month: 'Oct', Housing: 1500, Food: 650, Transport: 280, Other: 380 },
];

const FORECAST_DATA = [
    { month: 'Jul', actual: 2750, forecast: null },
    { month: 'Aug', actual: 2640, forecast: null },
    { month: 'Sep', actual: 2870, forecast: null },
    { month: 'Oct', actual: 2810, forecast: 2810 },
    { month: 'Nov', actual: null, forecast: 2950 },
    { month: 'Dec', actual: null, forecast: 3100 },
    { month: 'Jan', actual: null, forecast: 3050 },
];

const CATEGORY_COMPARISON = [
    { category: 'Housing', current: 1500, previous: 1500 },
    { category: 'Food', current: 650, previous: 620 },
    { category: 'Transport', current: 280, previous: 300 },
    { category: 'Entertainment', current: 400, previous: 350 },
    { category: 'Shopping', current: 350, previous: 200 },
];

export default function Analytics() {
    return (
        <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-8">
            <div className="page-header">
                <div>
                    <h1 className="text-3xl font-bold mb-1">Analytics & Forecast</h1>
                    <p className="text-secondary">Deep dive into your spending patterns and future projections</p>
                </div>
                <div className="flex gap-2">
                    <select className="form-control bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] w-auto">
                        <option>Last 6 Months</option>
                        <option>This Year</option>
                        <option>All Time</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Monthly Spending Breakdown */}
                <div className="glass p-6 flex flex-col">
                    <h2 className="text-lg font-semibold mb-6">Monthly Spending Breakdown</h2>
                    <div className="flex-1 min-h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MONTHLY_SPENDING} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis dataKey="month" stroke="#718096" tick={{ fill: '#718096' }} axisLine={false} tickLine={false} />
                                <YAxis stroke="#718096" tick={{ fill: '#718096' }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val} `} />
                                <RechartsTooltip
                                    contentStyle={{ backgroundColor: '#1A1D24', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                <Bar dataKey="Housing" stackId="a" fill="#6366F1" radius={[0, 0, 4, 4]} />
                                <Bar dataKey="Food" stackId="a" fill="#8B5CF6" />
                                <Bar dataKey="Transport" stackId="a" fill="#EC4899" />
                                <Bar dataKey="Other" stackId="a" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI Forecast */}
                <div className="glass p-6 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                        <span className="text-8xl">🤖</span>
                    </div>
                    <div className="flex justify-between items-start mb-6 relative z-10">
                        <div>
                            <h2 className="text-lg font-semibold flex items-center gap-2">
                                <span>AI Spending Forecast</span>
                                <span className="badge badge-primary text-[10px] px-2 py-0.5">EXPERIMENTAL</span>
                            </h2>
                            <p className="text-sm text-secondary mt-1">Predicted expenses for the next 3 months</p>
                        </div>
                    </div>
                    <div className="flex-1 min-h-[350px] relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={FORECAST_DATA} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis dataKey="month" stroke="#718096" tick={{ fill: '#718096' }} axisLine={false} tickLine={false} />
                                <YAxis stroke="#718096" tick={{ fill: '#718096' }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val} `} />
                                <RechartsTooltip
                                    contentStyle={{ backgroundColor: '#1A1D24', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                <Area type="monotone" dataKey="actual" fill="url(#colorActual)" fillOpacity={0.3} stroke="none" name="Actual" />
                                <Line type="monotone" dataKey="actual" stroke="#10B981" strokeWidth={3} dot={{ r: 4, fill: '#10B981' }} activeDot={{ r: 6 }} name="Actual Spend" />
                                <Line type="monotone" dataKey="forecast" stroke="#8B5CF6" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4, fill: '#8B5CF6' }} activeDot={{ r: 6 }} name="Predicted Spend" />
                                <defs>
                                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Category Comparison */}
                <div className="glass p-6 lg:col-span-2 flex flex-col">
                    <h2 className="text-lg font-semibold mb-6">This Month vs Last Month</h2>
                    <div className="flex-1 min-h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={CATEGORY_COMPARISON} margin={{ top: 20, right: 30, left: 0, bottom: 0 }} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
                                <XAxis type="number" stroke="#718096" tick={{ fill: '#718096' }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val} `} />
                                <YAxis dataKey="category" type="category" stroke="#718096" tick={{ fill: '#718096' }} width={100} axisLine={false} tickLine={false} />
                                <RechartsTooltip
                                    contentStyle={{ backgroundColor: '#1A1D24', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                <Bar dataKey="previous" name="Last Month" fill="#4B5563" radius={[0, 4, 4, 0]} barSize={20} />
                                <Bar dataKey="current" name="This Month" fill="#6366F1" radius={[0, 4, 4, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
