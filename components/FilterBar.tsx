
import React, { useState, useRef, useEffect } from 'react';

interface FilterBarProps {
  onQuickRangeChange: (range: string) => void;
  selectedRange: string;
}

const FilterBar: React.FC<FilterBarProps> = ({ onQuickRangeChange, selectedRange }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const quickRanges = ['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days'];

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm mb-6 relative z-30">
      <div className="p-4 lg:p-5 flex flex-col lg:flex-row gap-4 lg:gap-6 items-start lg:items-center justify-between overflow-visible">
        
        {/* Date Filters */}
        <div className="grid grid-cols-2 md:flex items-center gap-3 w-full lg:w-auto">
          <div className="relative w-full md:w-auto">
            <label className="text-[9px] uppercase font-bold text-slate-400 absolute -top-2 left-2 bg-white px-1 z-10">From</label>
            <i className="fas fa-calendar-alt absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]"></i>
            <input type="date" className="pl-8 pr-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-600 w-full md:w-32 appearance-none" />
          </div>
          <span className="hidden md:inline text-slate-300 text-xs">to</span>
          <div className="relative w-full md:w-auto">
            <label className="text-[9px] uppercase font-bold text-slate-400 absolute -top-2 left-2 bg-white px-1 z-10">To</label>
            <i className="fas fa-calendar-alt absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]"></i>
            <input type="date" className="pl-8 pr-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-600 w-full md:w-32 appearance-none" />
          </div>
        </div>

        {/* Quick Range & Search */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto overflow-visible">
          <div className="relative w-full sm:w-auto" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition-all focus:outline-none w-full sm:min-w-[140px] justify-between"
            >
              <span className="truncate">
                <i className="fas fa-clock mr-2 text-slate-400"></i>
                {selectedRange || 'Quick Range'}
              </span>
              <i className="fas fa-chevron-down text-[10px] text-slate-400"></i>
            </button>
            
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-full sm:w-48 bg-white border border-slate-200 rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 z-50">
                <div className="py-1">
                  {quickRanges.map(range => (
                    <button 
                      key={range}
                      onClick={() => {
                        onQuickRangeChange(range);
                        setIsDropdownOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-medium"
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative w-full sm:flex-1 lg:flex-none">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
            <input 
              type="text" 
              placeholder="Search ID, Phone or Order ID..." 
              className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full lg:w-72 placeholder:text-slate-400" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
