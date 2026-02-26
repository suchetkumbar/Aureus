import { useState } from 'react';
import { Search, Filter, Plus, Upload, MoreHorizontal } from 'lucide-react';

const MOCK_TRANSACTIONS = [
    { id: 1, date: '2023-10-14', merchant: 'Whole Foods Market', category: 'Groceries', amount: 124.50, type: 'expense' },
    { id: 2, date: '2023-10-13', merchant: 'TechCorp Salary', category: 'Income', amount: 4120.00, type: 'income' },
    { id: 3, date: '2023-10-12', merchant: 'Netflix', category: 'Entertainment', amount: 15.99, type: 'expense' },
    { id: 4, date: '2023-10-11', merchant: 'Uber', category: 'Transport', amount: 24.10, type: 'expense' },
    { id: 5, date: '2023-10-10', merchant: 'Electric Bill', category: 'Bills', amount: 145.00, type: 'expense' },
    { id: 6, date: '2023-10-09', merchant: 'Amazon', category: 'Shopping', amount: 89.99, type: 'expense' },
    { id: 7, date: '2023-10-08', merchant: 'Starbucks', category: 'Food', amount: 6.50, type: 'expense' },
];

const CATEGORY_COLORS: Record<string, string> = {
    'Groceries': 'badge-success',
    'Income': 'badge-primary pl-bg-primary', // Wait, Income should be distinct - let's use some custom inline or standard success
    'Entertainment': 'badge-info',
    'Transport': 'badge-warning',
    'Bills': 'badge-danger',
    'Shopping': 'badge-primary',
    'Food': 'badge-warning',
};

export default function Transactions() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTransactions = MOCK_TRANSACTIONS.filter(tx =>
        tx.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto">
            <div className="page-header">
                <div>
                    <h1 className="text-3xl font-bold mb-1">Transactions</h1>
                    <p className="text-secondary">Manage and categorize your spending</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn btn-outline">
                        <Upload size={18} />
                        <span>Import CSV</span>
                    </button>
                    <button className="btn btn-primary">
                        <Plus size={18} />
                        <span>New Transaction</span>
                    </button>
                </div>
            </div>

            <div className="glass flex flex-col">
                {/* Toolbar */}
                <div className="p-4 border-b border-[rgba(255,255,255,0.05)] flex justify-between items-center gap-4 flex-wrap">
                    <div className="relative flex-1 min-w-[250px] max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                        <input
                            type="text"
                            placeholder="Search transactions..."
                            className="form-control pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-3">
                        <button className="btn btn-outline px-3 transition-colors hover:bg-[rgba(255,255,255,0.05)] text-sm">
                            <Filter size={16} className="mr-2" />
                            Filter by Category
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-secondary text-sm border-b border-[rgba(255,255,255,0.05)]">
                                <th className="font-medium p-4 pl-6">Date</th>
                                <th className="font-medium p-4">Merchant</th>
                                <th className="font-medium p-4">Category</th>
                                <th className="font-medium p-4 text-right">Amount</th>
                                <th className="font-medium p-4 pr-6 w-10"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((tx) => (
                                <tr key={tx.id} className="border-b border-[rgba(255,255,255,0.05)] last:border-0 hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                                    <td className="p-4 pl-6 text-secondary whitespace-nowrap">{tx.date}</td>
                                    <td className="p-4 font-medium">{tx.merchant}</td>
                                    <td className="p-4">
                                        <span className={`badge ${CATEGORY_COLORS[tx.category] || 'badge-info'}`}>
                                            {tx.category}
                                        </span>
                                    </td>
                                    <td className={`p-4 text-right font-medium whitespace-nowrap ${tx.type === 'income' ? 'text-success' : ''}`}>
                                        {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                                    </td>
                                    <td className="p-4 pr-6 text-center">
                                        <button className="p-2 text-secondary hover:text-white rounded-md hover:bg-[rgba(255,255,255,0.05)] transition-colors">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredTransactions.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-secondary">
                                        No transactions found matching your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination placeholder */}
                <div className="p-4 border-t border-[rgba(255,255,255,0.05)] flex justify-between items-center text-sm text-secondary">
                    <div>Showing 1 to {filteredTransactions.length} of {filteredTransactions.length} entries</div>
                    <div className="flex gap-1">
                        <button className="px-3 py-1 rounded bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] transition-colors" disabled>Previous</button>
                        <button className="px-3 py-1 rounded bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] transition-colors" disabled>Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
