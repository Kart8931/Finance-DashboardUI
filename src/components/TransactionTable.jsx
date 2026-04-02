import React, { useState } from 'react';
import { Search, Plus, MoreVertical, FilterX } from 'lucide-react';

const transactionsData = [
  { id: 1, date: '2024-04-01', amount: 5000, category: 'Salary', type: 'income' },
  { id: 2, date: '2024-04-02', amount: 150, category: 'Food', type: 'expense' },
  { id: 3, date: '2024-04-03', amount: 200, category: 'Transport', type: 'expense' },
  { id: 4, date: '2024-04-05', amount: 1200, category: 'Freelance', type: 'income' },
  { id: 5, date: '2024-04-06', amount: 450, category: 'Shopping', type: 'expense' },
];

const TransactionTable = ({ role }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = transactionsData.filter(t => 
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h3 className="text-2xl font-black text-gray-800">Recent Activity</h3>
          <p className="text-sm text-gray-500 font-medium">Monitoring your latest transactions</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search category..." 
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm font-semibold transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          {role === 'Admin' && (
            <button className="bg-blue-600 text-white p-3 rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-transform active:scale-95">
              <Plus size={20} strokeWidth={3} />
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[600px]">
          <thead>
            <tr className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black border-b border-gray-50">
              <th className="pb-4 pl-2">Date</th>
              <th className="pb-4">Category</th>
              <th className="pb-4">Amount</th>
              <th className="pb-4">Type</th>
              {role === 'Admin' && <th className="pb-4 text-right">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((t) => (
                <tr key={t.id} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="py-5 pl-2 text-sm font-bold text-gray-600">{t.date}</td>
                  <td className="py-5 text-sm font-black text-gray-800">{t.category}</td>
                  <td className={`py-5 text-sm font-black ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {t.type === 'income' ? '+' : '-'} ₹{t.amount.toLocaleString()}
                  </td>
                  <td className="py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      t.type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                    }`}>
                      {t.type}
                    </span>
                  </td>
                  {role === 'Admin' && (
                    <td className="py-5 text-right">
                      <button className="text-gray-400 hover:text-blue-600 transition-colors p-2 hover:bg-blue-50 rounded-lg">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              /* EMPTY STATE */
              <tr>
                <td colSpan={role === 'Admin' ? 5 : 4} className="py-20 text-center">
                  <div className="flex flex-col items-center justify-center opacity-40">
                    <FilterX size={48} className="mb-4 text-gray-400" />
                    <p className="font-bold text-lg text-gray-600">No transactions found</p>
                    <p className="text-sm">Try searching for a different category like "Food" or "Salary"</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;