import {
    ArrowUpRight,
    ArrowDownRight,
    Wallet,
    CreditCard,
    PiggyBank,
    TrendingUp
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';

// Mock data (we'll replace this with API data later)
const MOCK_STATS = {
    totalBalance: 12450.80,
    monthlyIncome: 8240.00,
    monthlySpend: 3120.45,
    savingsRate: 62.1
};

const TREND_DATA = [
    { name: 'Jan', spend: 3400 },
    { name: 'Feb', spend: 2800 },
    { name: 'Mar', spend: 3100 },
    { name: 'Apr', spend: 2900 },
    { name: 'May', spend: 3500 },
    { name: 'Jun', spend: 3120 },
];

const CATEGORY_DATA = [
    { name: 'Housing', value: 1500, color: '#6366F1' },
    { name: 'Food', value: 600, color: '#8B5CF6' },
    { name: 'Transport', value: 300, color: '#EC4899' },
    { name: 'Entertainment', value: 400, color: '#10B981' },
    { name: 'Other', value: 320, color: '#F59E0B' },
];

const RECENT_TRANSACTIONS = [
    { id: 1, merchant: 'Whole Foods Market', category: 'Food', amount: 124.50, date: 'Today, 2:40 PM', type: 'expense' },
    { id: 2, merchant: 'TechCorp Salary', category: 'Income', amount: 4120.00, date: 'Yesterday', type: 'income' },
    { id: 3, merchant: 'Netflix', category: 'Entertainment', amount: 15.99, date: 'Oct 12', type: 'expense' },
    { id: 4, merchant: 'Uber', category: 'Transport', amount: 24.10, date: 'Oct 11', type: 'expense' },
    { id: 5, merchant: 'Electric Bill', category: 'Housing', amount: 145.00, date: 'Oct 10', type: 'expense' },
];

const StatCard = ({ title, amount, trend, trendUp, icon: Icon, colorClass }: any) => (
    <div className="glass p-5 flex flex-col gap-4">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-sm font-medium text-secondary mb-1">{title}</h3>
                <span className="text-2xl font-bold">${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className={`p-2 rounded-lg ${colorClass} bg-opacity-20`}>
                <Icon size={20} className={colorClass.replace('bg-', 'text-')} />
            </div>
        </div>
        <div className={`flex items-center gap-1 text-sm ${trendUp ? 'text-success' : 'text-danger'}`}>
            {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            <span>{trend}% from last month</span>
        </div>
    </div>
);

export default function Dashboard() {
    return (
        <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto">
            <div className="page-header">
                <div>
                    <h1 className="text-3xl font-bold mb-1">Welcome back, User! 👋</h1>
                    <p className="text-secondary">Here's your financial overview for this month</p>
                </div>
                <button className="btn btn-primary">
                    <span className="mr-2">+</span> Add Transaction
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Total Balance"
                    amount={MOCK_STATS.totalBalance}
                    trend={12.5}
                    trendUp={true}
                    icon={Wallet}
                    colorClass="bg-info"
                />
                <StatCard
                    title="Monthly Income"
                    amount={MOCK_STATS.monthlyIncome}
                    trend={2.4}
                    trendUp={true}
                    icon={TrendingUp}
                    colorClass="bg-success"
                />
                <StatCard
                    title="Monthly Spend"
                    amount={MOCK_STATS.monthlySpend}
                    trend={4.2}
                    trendUp={false}
                    icon={CreditCard}
                    colorClass="bg-danger"
                />
                <StatCard
                    title="Savings Rate"
                    amount={MOCK_STATS.savingsRate}
                    trend={8.1}
                    trendUp={true}
                    icon={PiggyBank}
                    colorClass="bg-primary"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="glass p-6 lg:col-span-2 flex flex-col">
                    <h2 className="text-lg font-semibold mb-6">Spending Trend</h2>
                    <div className="flex-1 min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={TREND_DATA} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis dataKey="name" stroke="#718096" tick={{ fill: '#718096' }} axisLine={false} tickLine={false} />
                                <YAxis stroke="#718096" tick={{ fill: '#718096' }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1A1D24', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Line type="monotone" dataKey="spend" stroke="#6366F1" strokeWidth={3} dot={{ fill: '#6366F1', r: 4 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass p-6 flex flex-col">
                    <h2 className="text-lg font-semibold mb-6">Spending by Category</h2>
                    <div className="flex-1 min-h-[300px] flex items-center justify-center relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={CATEGORY_DATA}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={110}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {CATEGORY_DATA.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1A1D24', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                    formatter={(value: any) => `$${value}`}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-sm text-secondary">Total</span>
                            <span className="text-2xl font-bold">${MOCK_STATS.monthlySpend}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="glass p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-semibold">Recent Transactions</h2>
                    <button className="text-primary text-sm font-medium hover:text-primary-hover">View All</button>
                </div>
                <div className="flex flex-col gap-4">
                    {RECENT_TRANSACTIONS.map((tx) => (
                        <div key={tx.id} className="flex justify-between items-center p-3 rounded-lg hover:bg-[rgba(255,255,255,0.02)] transition-colors border-b border-[rgba(255,255,255,0.05)] last:border-0">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-lg">
                                    {tx.category === 'Food' ? '🍔' : tx.category === 'Transport' ? '🚗' : tx.category === 'Income' ? '💵' : tx.category === 'Entertainment' ? '🎬' : '🛒'}
                                </div>
                                <div>
                                    <h4 className="font-medium">{tx.merchant}</h4>
                                    <div className="flex gap-2 text-xs text-secondary mt-1">
                                        <span>{tx.date}</span>
                                        <span>•</span>
                                        <span>{tx.category}</span>
                                    </div>
                                </div>
                            </div>
                            <div className={`font-semibold ${tx.type === 'income' ? 'text-success' : ''}`}>
                                {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
