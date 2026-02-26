import { Plus, Target, Wallet, AlertCircle } from 'lucide-react';

const BUDGETS = [
    { category: 'Housing', limit: 1600, spent: 1500, color: 'bg-primary' },
    { category: 'Food', limit: 800, spent: 650, color: 'bg-accent' },
    { category: 'Transport', limit: 400, spent: 280, color: 'bg-pink-500' },
    { category: 'Entertainment', limit: 300, spent: 400, color: 'bg-danger' }, // Over budget
    { category: 'Shopping', limit: 500, spent: 350, color: 'bg-info' },
];

const SAVINGS_GOALS = [
    { name: 'Emergency Fund', target: 20000, current: 15500, deadline: '2024-12-31' },
    { name: 'Europe Vacation', target: 5000, current: 2100, deadline: '2024-06-01' },
    { name: 'New Laptop', target: 2500, current: 2500, deadline: '2023-11-15' }, // Completed
];

export default function Budget() {
    return (
        <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-8">
            <div className="page-header">
                <div>
                    <h1 className="text-3xl font-bold mb-1">Budget & Goals</h1>
                    <p className="text-secondary">Track your monthly limits and long-term savings</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn btn-outline">
                        <Target size={18} />
                        <span>New Goal</span>
                    </button>
                    <button className="btn btn-primary">
                        <Plus size={18} />
                        <span>Create Budget</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Monthly Budgets */}
                <div className="glass p-6 flex flex-col gap-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-semibold flex items-center gap-2">
                            <Wallet size={20} className="text-primary" /> Monthly Budgets
                        </h2>
                        <span className="text-sm font-medium text-secondary">October 2023</span>
                    </div>

                    <div className="flex flex-col gap-5">
                        {BUDGETS.map((budget, idx) => {
                            const overflow = budget.spent > budget.limit;
                            const percentage = Math.min((budget.spent / budget.limit) * 100, 100);

                            return (
                                <div key={idx} className="flex flex-col gap-2">
                                    <div className="flex justify-between items-end">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium">{budget.category}</span>
                                            {overflow && <AlertCircle size={14} className="text-danger" />}
                                        </div>
                                        <div className="text-sm">
                                            <span className={overflow ? 'text-danger font-semibold' : ''}>${budget.spent}</span>
                                            <span className="text-secondary"> / ${budget.limit}</span>
                                        </div>
                                    </div>
                                    <div className="h-2 w-full bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${overflow ? 'bg-danger' : budget.color}`}
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                    <div className="text-xs text-secondary flex justify-between">
                                        <span>{percentage.toFixed(0)}% used</span>
                                        {overflow ? (
                                            <span className="text-danger">Over by ${(budget.spent - budget.limit).toFixed(2)}</span>
                                        ) : (
                                            <span>${(budget.limit - budget.spent).toFixed(2)} left</span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Savings Goals */}
                <div className="glass p-6 flex flex-col gap-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-semibold flex items-center gap-2">
                            <Target size={20} className="text-accent" /> Savings Goals
                        </h2>
                    </div>

                    <div className="flex flex-col gap-5">
                        {SAVINGS_GOALS.map((goal, idx) => {
                            const percentage = Math.min((goal.current / goal.target) * 100, 100);
                            const isCompleted = goal.current >= goal.target;

                            return (
                                <div key={idx} className="p-4 rounded-xl border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] flex flex-col gap-3">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-semibold text-base">{goal.name}</h3>
                                            <p className="text-xs text-secondary mt-0.5">Target: {new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                                        </div>
                                        {isCompleted && (
                                            <span className="badge badge-success px-2 py-0.5 text-[10px]">COMPLETED</span>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1.5 mt-2">
                                        <div className="flex justify-between text-sm items-baseline">
                                            <span className="font-bold text-lg">${goal.current.toLocaleString()}</span>
                                            <span className="text-secondary">/ ${goal.target.toLocaleString()}</span>
                                        </div>
                                        <div className="h-2.5 w-full bg-[rgba(0,0,0,0.2)] rounded-full overflow-hidden shadow-inner">
                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ${isCompleted ? 'bg-success' : 'bg-gradient-to-r from-accent to-primary'}`}
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
