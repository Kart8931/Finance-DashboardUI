import React from 'react';

const SummaryCard = ({ title, amount, Icon, bgColor }) => {
  return (
    <div className={`${bgColor} p-6 rounded-3xl shadow-xl border-b-4 border-black/10 text-white transform hover:scale-105 transition-all duration-300 cursor-pointer`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium opacity-80 uppercase tracking-wider">{title}</p>
          <h3 className="text-3xl font-black mt-1 tracking-tight">₹{amount.toLocaleString()}</h3>
        </div>
       
        <div className="bg-white/20 p-4 rounded-2xl shadow-inner">
          <Icon size={28} strokeWidth={2.5} />
        </div>
      </div>
      <div className="mt-4 flex items-center text-[10px] font-bold bg-white/20 w-fit px-3 py-1 rounded-full uppercase tracking-tighter">
        <span>+ 12.5% vs last month</span>
      </div>
    </div>
  );
};

export default SummaryCard;