import React from 'react';
import { Lightbulb, AlertCircle, CheckCircle } from 'lucide-react';

const Insights = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {/* Insight 1 */}
      <div className="bg-amber-50 border border-amber-100 p-5 rounded-3xl flex gap-4 items-start">
        <div className="bg-amber-500 text-white p-2 rounded-xl">
          <Lightbulb size={20} />
        </div>
        <div>
          <h4 className="font-bold text-amber-900 text-sm">Top Spending</h4>
          <p className="text-xs text-amber-700 mt-1">Your highest spending this month is on <span className="font-bold">Rent (₹800)</span>.</p>
        </div>
      </div>

      {/* Insight 2 */}
      <div className="bg-blue-50 border border-blue-100 p-5 rounded-3xl flex gap-4 items-start">
        <div className="bg-blue-500 text-white p-2 rounded-xl">
          <CheckCircle size={20} />
        </div>
        <div>
          <h4 className="font-bold text-blue-900 text-sm">Savings Goal</h4>
          <p className="text-xs text-blue-700 mt-1">You've saved <span className="font-bold">15% more</span> than last month. Keep it up!</p>
        </div>
      </div>

      {/* Insight 3 */}
      <div className="bg-rose-50 border border-rose-100 p-5 rounded-3xl flex gap-4 items-start">
        <div className="bg-rose-500 text-white p-2 rounded-xl">
          <AlertCircle size={20} />
        </div>
        <div>
          <h4 className="font-bold text-rose-900 text-sm">Budget Alert</h4>
          <p className="text-xs text-rose-700 mt-1">Food expenses are <span className="font-bold">10% above</span> your set limit.</p>
        </div>
      </div>
    </div>
  );
};

export default Insights;