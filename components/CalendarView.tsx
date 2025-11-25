import React, { useMemo } from 'react';
import { Trade, DailyStats } from '../types';

interface CalendarViewProps {
  trades: Trade[];
}

export const CalendarView: React.FC<CalendarViewProps> = ({ trades }) => {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-indexed

  // Helper to get days in month
  const getDaysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y: number, m: number) => {
    let day = new Date(y, m, 1).getDay();
    // Adjust so Monday is 0, Sunday is 6 (optional, but requested image looks like standard Mon-Sun)
    // Standard JS getDay(): Sun=0, Mon=1...
    // Let's use standard grid where index 0 is Sunday or Monday depending on preference.
    // The image shows Monday first.
    return day === 0 ? 6 : day - 1;
  };

  const daysInMonth = getDaysInMonth(year, month);
  const startDay = getFirstDayOfMonth(year, month);
  
  const dailyData = useMemo(() => {
    const map = new Map<string, DailyStats>();
    trades.forEach(trade => {
      // Filter for current month/year only logic if strictly monthly view
      const tDate = new Date(trade.date);
      if(tDate.getMonth() !== month || tDate.getFullYear() !== year) return;

      const dateKey = tDate.getDate().toString();
      
      const existing = map.get(dateKey) || { date: trade.date, pnl: 0, trades: 0, wins: 0, losses: 0 };
      existing.pnl += trade.pnl;
      existing.trades += 1;
      if (trade.pnl > 0) existing.wins += 1;
      else if (trade.pnl < 0) existing.losses += 1;
      
      map.set(dateKey, existing);
    });
    return map;
  }, [trades, month, year]);

  const daysArray = Array.from({ length: 42 }, (_, i) => {
    const dayNumber = i - startDay + 1;
    if (dayNumber > 0 && dayNumber <= daysInMonth) {
      return dayNumber;
    }
    return null;
  });

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden">
      <div className="p-4 border-b border-slate-700 flex justify-between items-center">
        <h2 className="text-lg font-bold text-white">{monthNames[month]} {year}</h2>
        <div className="text-sm text-slate-400">Monthly P&L Overview</div>
      </div>
      
      {/* Calendar Grid */}
      <div className="grid grid-cols-7 border-b border-slate-700 bg-slate-900/50">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(d => (
          <div key={d} className="py-3 text-center text-sm font-medium text-slate-400">
            {d}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 auto-rows-fr">
        {daysArray.map((day, idx) => {
          const stats = day ? dailyData.get(day.toString()) : undefined;
          const isProfitable = stats && stats.pnl > 0;
          const isLoss = stats && stats.pnl < 0;
          const isNeutral = stats && stats.pnl === 0;

          // Determine background color based on PnL
          let bgClass = "bg-slate-800";
          if (day && stats) {
              if (isProfitable) bgClass = "bg-emerald-900/20";
              else if (isLoss) bgClass = "bg-rose-900/20";
          }
          
          return (
            <div 
              key={idx} 
              className={`min-h-[100px] border-b border-r border-slate-700 p-2 transition-colors hover:bg-slate-750 relative group ${bgClass}`}
            >
              {day && (
                <>
                  <span className="text-slate-500 text-sm font-medium">{day}</span>
                  {stats && (
                    <div className="mt-2 flex flex-col items-center justify-center h-full pb-4">
                      <span className={`text-sm font-bold ${isProfitable ? 'text-emerald-400' : isLoss ? 'text-rose-400' : 'text-slate-200'}`}>
                        {stats.pnl >= 0 ? '+' : ''}${stats.pnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <span className="text-xs text-slate-400 mt-1">
                        {stats.trades} trade{stats.trades !== 1 ? 's' : ''}
                      </span>
                    </div>
                  )}
                  {/* Hover detail */}
                  {stats && (
                    <div className="absolute inset-0 bg-slate-900/90 hidden group-hover:flex flex-col items-center justify-center z-10 p-1 text-center">
                       <span className="text-xs text-white mb-1">Wins: {stats.wins}</span>
                       <span className="text-xs text-white">Losses: {stats.losses}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};