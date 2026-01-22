
import React, { useState, useCallback, useMemo } from 'react';
import StatsCards from './components/StatsCards';
import FilterBar from './components/FilterBar';
import PaymentTable from './components/PaymentTable';
import Toast from './components/Toast';
import { Invoice, ToastState } from './types';

const INITIAL_INVOICES: Invoice[] = [
  {
    id: '#INV-9402',
    date: 'Jan 02, 2026',
    collected: 5500.00,
    deliveryFee: 60.00,
    codFee: 15.00,
    receivable: 5425.00,
    status: 'Settled',
    orderCount: 12,
    txnId: '88231024',
    paidDate: 'Jan 03, 2026'
  },
  {
    id: '#INV-9403',
    date: 'Jan 03, 2026',
    collected: 2200.00,
    deliveryFee: 60.00,
    codFee: 10.00,
    receivable: 2130.00,
    status: 'Processing',
    orderCount: 5
  },
  {
    id: '#INV-9404',
    date: 'Jan 04, 2026',
    collected: 12500.00,
    deliveryFee: 150.00,
    codFee: 35.00,
    receivable: 12315.00,
    status: 'Processing',
    orderCount: 22
  },
  {
    id: '#INV-9405',
    date: 'Jan 01, 2026',
    collected: 3200.00,
    deliveryFee: 60.00,
    codFee: 10.00,
    receivable: 3130.00,
    status: 'Settled',
    orderCount: 8,
    txnId: '77219012',
    paidDate: 'Jan 02, 2026'
  }
];

const App: React.FC = () => {
  const [invoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [selectedRange, setSelectedRange] = useState('Quick Range');
  const [toast, setToast] = useState<ToastState>({
    message: '',
    type: 'info',
    visible: false
  });

  const totals = useMemo(() => {
    return invoices.reduce((acc, inv) => ({
      collected: acc.collected + inv.collected,
      deliveryFee: acc.deliveryFee + inv.deliveryFee,
      codFee: acc.codFee + inv.codFee,
      receivable: acc.receivable + inv.receivable
    }), { collected: 0, deliveryFee: 0, codFee: 0, receivable: 0 });
  }, [invoices]);

  const lastSettle = useMemo(() => {
    const settled = invoices.filter(inv => inv.status === 'Settled');
    if (settled.length === 0) return { amount: 0, date: 'N/A' };
    const last = settled[0];
    return { amount: last.collected, date: last.paidDate || 'N/A' };
  }, [invoices]);

  const showToast = useCallback((message: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToast({ message, type, visible: true });
  }, []);

  const hideToast = useCallback(() => {
    setToast(prev => ({ ...prev, visible: false }));
  }, []);

  const handleQuickRangeChange = (range: string) => {
    setSelectedRange(range);
    showToast(`Filtering for: ${range}`, 'info');
  };

  const handleTableAction = (action: string, id: string) => {
    showToast(`${action} triggered for ${id}`, 'success');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900">Payment Details</h1>
            <p className="text-slate-500 text-sm mt-1">Manage and track your merchant settlements</p>
          </div>

          <StatsCards 
            collected={totals.collected}
            deliveryFee={totals.deliveryFee}
            codFee={totals.codFee}
            receivable={totals.receivable}
            lastSettle={lastSettle}
          />

          <FilterBar 
            selectedRange={selectedRange} 
            onQuickRangeChange={handleQuickRangeChange} 
          />

          <div className="mb-12">
            <PaymentTable 
              invoices={invoices} 
              onAction={handleTableAction} 
            />
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-slate-200 bg-white text-center mt-auto">
        <p className="text-xs text-slate-400 font-medium tracking-wide">
          &copy; 2025 Merchant Services Portal. All rights reserved.
        </p>
      </footer>

      <Toast toast={toast} onClose={hideToast} />
    </div>
  );
};

export default App;
