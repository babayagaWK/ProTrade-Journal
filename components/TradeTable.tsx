import React from 'react';
import { Trade } from '../types';
import { Trash2, FileText, Image as ImageIcon } from 'lucide-react';

interface TradeTableProps {
  trades: Trade[];
  onDelete: (id: string) => void;
}

export const TradeTable: React.FC<TradeTableProps> = ({ trades, onDelete }) => {
  return (
    <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden">
       <div className="p-4 border-b border-slate-700 flex justify-between items-center">
        <h2 className="text-lg font-bold text-white">Trade Log (Sheet View)</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900/50 text-slate-400 text-sm border-b border-slate-700">
              <th className="p-4 font-medium">Date</th>
              <th className="p-4 font-medium">Symbol</th>
              <th className="p-4 font-medium">Type</th>
              <th className="p-4 font-medium">Setup</th>
              <th className="p-4 font-medium text-right">Entry</th>
              <th className="p-4 font-medium text-right">Exit</th>
              <th className="p-4 font-medium text-right">Size</th>
              <th className="p-4 font-medium text-right">P&L</th>
              <th className="p-4 font-medium text-center">Data</th>
              <th className="p-4 font-medium text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {trades.length === 0 ? (
                <tr>
                    <td colSpan={10} className="p-8 text-center text-slate-500">No trades recorded yet.</td>
                </tr>
            ) : (
                trades.map((trade) => (
                <tr key={trade.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="p-4 text-slate-300 text-sm">{trade.date}</td>
                    <td className="p-4 text-white font-bold text-sm">{trade.symbol}</td>
                    <td className="p-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${trade.type === 'LONG' ? 'bg-emerald-900/50 text-emerald-400' : 'bg-rose-900/50 text-rose-400'}`}>
                        {trade.type}
                    </span>
                    </td>
                    <td className="p-4 text-slate-300 text-sm">{trade.setup}</td>
                    <td className="p-4 text-right text-slate-300 text-sm">{trade.entryPrice}</td>
                    <td className="p-4 text-right text-slate-300 text-sm">{trade.exitPrice}</td>
                    <td className="p-4 text-right text-slate-300 text-sm">{trade.quantity}</td>
                    <td className={`p-4 text-right font-bold text-sm ${trade.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {trade.pnl >= 0 ? '+' : ''}{trade.pnl.toFixed(2)}
                    </td>
                    <td className="p-4">
                        <div className="flex justify-center gap-2">
                            {trade.notes && <FileText className="w-4 h-4 text-indigo-400" title={trade.notes} />}
                            {trade.imageUrl && <ImageIcon className="w-4 h-4 text-blue-400" title="Has Screenshot" />}
                            {trade.aiAnalysis && <span className="text-[10px] bg-indigo-600 text-white px-1 rounded cursor-help" title={trade.aiAnalysis}>AI</span>}
                        </div>
                    </td>
                    <td className="p-4 text-center">
                    <button 
                        onClick={() => onDelete(trade.id)}
                        className="text-slate-500 hover:text-rose-400 transition-colors"
                        title="Delete Trade"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    </td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};