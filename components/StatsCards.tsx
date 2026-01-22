
import React from 'react';

interface StatsProps {
  collected: number;
  deliveryFee: number;
  codFee: number;
  receivable: number;
  lastSettle: {
    amount: number;
    date: string;
  };
}

const StatsCards: React.FC<StatsProps> = ({ 
  collected, 
  deliveryFee, 
  codFee, 
  receivable,
  lastSettle 
}) => {
  const formatCurrency = (val: number) => 
    `৳ ${val.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  const stats = [
    { 
      label: 'Collected', 
      value: formatCurrency(collected), 
      icon: 'fa-money-bill-wave', 
      color: 'text-blue-600', 
      desc: 'Total amount collected' 
    },
    { 
      label: 'Delivery Fee', 
      value: formatCurrency(deliveryFee), 
      icon: 'fa-truck', 
      color: 'text-orange-600', 
      desc: 'Total shipping cost' 
    },
    { 
      label: 'COD Fee', 
      value: formatCurrency(codFee), 
      icon: 'fa-hand-holding-usd', 
      color: 'text-orange-600', 
      desc: 'Cash handling charges' 
    },
    { 
      label: 'Receivable', 
      value: formatCurrency(receivable), 
      icon: 'fa-wallet', 
      color: 'text-custom-blue', 
      desc: 'Net payable to you',
      isPrimary: true
    },
    { 
      label: 'Last Settle', 
      value: formatCurrency(lastSettle.amount), 
      icon: 'fa-history', 
      color: 'text-green-600', 
      desc: `Paid on ${lastSettle.date}` 
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
      {stats.map((stat, idx) => (
        <div 
          key={idx} 
          className={`bg-white p-5 rounded-xl border ${
            stat.isPrimary ? 'border-2 border-custom-blue/10' : 'border-slate-100'
          } shadow-sm transition-all hover:shadow-md`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] uppercase font-bold tracking-wider ${stat.isPrimary ? 'text-custom-blue' : 'text-slate-500'}`}>
              {stat.label}
            </span>
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${stat.isPrimary ? 'bg-custom-blue/5' : 'bg-slate-50'}`}>
              <i className={`fas ${stat.icon} ${stat.color} text-[10px]`}></i>
            </div>
          </div>
          <div className={`text-xl font-bold ${stat.isPrimary ? 'text-custom-blue' : 'text-slate-900'}`}>
            {stat.value}
          </div>
          <div className={`text-[10px] mt-1.5 ${stat.isPrimary ? 'text-custom-blue/70' : stat.label === 'Last Settle' ? 'text-green-700 font-semibold' : 'text-slate-400'}`}>
            {stat.desc}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
