
import React, { useState, useRef, useEffect } from 'react';
import { Invoice } from '../types';

interface PaymentTableProps {
  invoices: Invoice[];
  onAction: (action: string, id: string) => void;
}

const PaymentTable: React.FC<PaymentTableProps> = ({ invoices, onAction }) => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm z-10 relative" ref={containerRef}>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px] lg:min-w-0">
          <thead>
            <tr className="bg-slate-50/50 text-slate-500 text-[10px] lg:text-[11px] uppercase tracking-wider font-semibold border-b border-slate-100">
              <th className="px-4 lg:px-6 py-4">Invoice ID</th>
              <th className="px-4 lg:px-6 py-4">Invoice Date</th>
              <th className="px-4 lg:px-6 py-4 text-right">Collected</th>
              <th className="px-4 lg:px-6 py-4 text-right text-orange-600">Del. Fee</th>
              <th className="px-4 lg:px-6 py-4 text-right text-orange-600">COD Fee</th>
              <th className="px-4 lg:px-6 py-4 text-custom-blue text-right">Receivable</th>
              <th className="px-4 lg:px-6 py-4">Status</th>
              <th className="px-4 lg:px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-xs lg:text-sm">
            {invoices.map((inv) => (
              <tr 
                key={inv.id} 
                className={`hover:bg-slate-50/50 transition-colors ${openDropdownId === inv.id ? 'bg-slate-50/80 z-20 relative' : ''}`}
              >
                <td className="px-4 lg:px-6 py-5">
                  <div className="font-bold text-custom-blue text-sm">{inv.id}</div>
                  <div className="mt-1.5">
                    <span className="bg-slate-100 text-slate-600 text-[9px] font-bold px-2 py-0.5 rounded border border-slate-200 inline-flex items-center gap-1">
                      <i className="fas fa-box text-[8px]"></i> {inv.orderCount} Orders
                    </span>
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-5 text-slate-700 font-medium">{inv.date}</td>
                <td className="px-4 lg:px-6 py-5 font-bold text-slate-900 text-right">৳ {inv.collected.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                <td className="px-4 lg:px-6 py-5 text-slate-600 font-medium text-right">৳ {inv.deliveryFee.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                <td className="px-4 lg:px-6 py-5 text-slate-600 font-medium text-right">৳ {inv.codFee.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                <td className="px-4 lg:px-6 py-5 font-bold text-slate-900 text-right">৳ {inv.receivable.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                <td className="px-4 lg:px-6 py-5">
                  <div className="flex flex-col gap-1">
                    <span className={`px-2 py-1 text-[9px] lg:text-[10px] font-bold rounded-full uppercase w-fit ${
                      inv.status === 'Settled' ? 'bg-green-50 text-green-700' : 
                      inv.status === 'Processing' ? 'bg-orange-50 text-orange-700' : 
                      'bg-red-50 text-red-700'
                    }`}>
                      {inv.status}
                    </span>
                    {inv.status === 'Settled' ? (
                      <div className="flex flex-col text-[8px] lg:text-[9px] text-slate-500 leading-tight">
                        <span>TXN: {inv.txnId}</span>
                        <span className="italic">Paid: {inv.paidDate}</span>
                      </div>
                    ) : (
                      <span className="text-[8px] lg:text-[9px] text-slate-500 italic leading-tight">
                        Pending settlement...
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-5 text-center">
                  <div className="relative inline-block text-left">
                    <button 
                      onClick={() => setOpenDropdownId(openDropdownId === inv.id ? null : inv.id)}
                      className="text-slate-400 hover:text-custom-blue p-1 transition-colors"
                    >
                      <i className="fas fa-ellipsis-v"></i>
                    </button>
                    
                    {openDropdownId === inv.id && (
                      <div className="absolute right-0 mt-1 w-48 lg:w-52 bg-white border border-slate-200 rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 divide-y divide-slate-100 z-50">
                        <div className="py-1">
                          <button onClick={() => { onAction('Complain', inv.id); setOpenDropdownId(null); }} className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 w-full text-left font-medium">
                            <i className="fas fa-bullhorn text-red-500 w-4"></i> Complain
                          </button>
                          <button onClick={() => { onAction('View Parcel List', inv.id); setOpenDropdownId(null); }} className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 w-full text-left font-medium">
                            <i className="fas fa-boxes text-blue-500 w-4"></i> View Parcel List
                          </button>
                        </div>
                        <div className="py-1">
                          <button onClick={() => { onAction('Invoice PDF', inv.id); setOpenDropdownId(null); }} className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 w-full text-left font-medium">
                            <i className="fas fa-file-pdf text-red-600 w-4"></i> Invoice PDF
                          </button>
                          <button onClick={() => { onAction('Transaction CSV', inv.id); setOpenDropdownId(null); }} className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 w-full text-left font-medium">
                            <i className="fas fa-file-csv text-green-600 w-4"></i> Transaction CSV
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PaymentTable;
