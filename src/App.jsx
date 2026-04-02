import React, { useState } from 'react';
import Layout from './components/Layout';
import SummaryCard from './components/SummaryCard';
import Charts from './components/Charts';
import TransactionTable from './components/TransactionTable';
import Insights from './components/Insights';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

function App() {
  const [role, setRole] = useState('Admin');

  return (
    <Layout role={role} setRole={setRole}>
      <div className="space-y-8">
        
        {/* 1. Summary Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard 
            title="Total Balance" 
            amount={125000} 
            Icon={Wallet} 
            bgColor="bg-blue-600" 
          />
          <SummaryCard 
            title="Total Income" 
            amount={45000} 
            Icon={TrendingUp} 
            bgColor="bg-emerald-500" 
          />
          <SummaryCard 
            title="Total Expenses" 
            amount={12500} 
            Icon={TrendingDown} 
            bgColor="bg-rose-500" 
          />
        </div>

        {/* 2. Charts Section (Ab ye clean hai) */}
        <Charts />

        {/* 3. Transactions Section (Ab hum is par kaam karenge) */}
       <TransactionTable role={role}/>
         <Insights/>

      </div>
    </Layout>
  );
}

export default App;