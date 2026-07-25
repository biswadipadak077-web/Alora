import React, { useState } from 'react';
import { Transaction } from '../types';
import { ArrowUpRight, ArrowDownLeft, Copy, Check, Building2, Gift, Search, Filter } from 'lucide-react';

interface TransactionsTabProps {
  transactions: Transaction[];
}

export const TransactionsTab: React.FC<TransactionsTabProps> = ({ transactions }) => {
  const [filter, setFilter] = useState<'all' | 'earn' | 'withdraw'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTx = transactions.filter((tx) => {
    if (filter === 'earn') return tx.type === 'earn';
    if (filter === 'withdraw') return tx.type === 'withdraw';
    return true;
  });

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Top Banner & Stats */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white">Payout & Earnings History</h2>
          <p className="text-xs text-slate-400 mt-1">
            Complete record of all points earned and UPI / Voucher withdrawals.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 self-stretch sm:self-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'all' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('earn')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'earn' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Earned
          </button>
          <button
            onClick={() => setFilter('withdraw')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'withdraw' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Withdrawals
          </button>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-3">
        {filteredTx.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-sm">
            No transactions found for this filter. Complete tasks or withdraw points to see history here!
          </div>
        ) : (
          filteredTx.map((tx) => (
            <div
              key={tx.id}
              className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center p-2 flex-shrink-0 ${
                    tx.type === 'earn'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : tx.paymentMethod === 'upi'
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                      : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                  }`}
                >
                  {tx.type === 'earn' ? (
                    <ArrowDownLeft className="w-5 h-5" />
                  ) : tx.paymentMethod === 'upi' ? (
                    <Building2 className="w-5 h-5" />
                  ) : (
                    <Gift className="w-5 h-5" />
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">{tx.title}</h3>
                  <p className="text-xs text-slate-400">{tx.description}</p>

                  {tx.upiId && (
                    <div className="text-[11px] font-mono text-cyan-300 mt-1">
                      UPI ID: {tx.upiId} {tx.utrNumber && `| Ref: ${tx.utrNumber}`}
                    </div>
                  )}

                  {tx.voucherCode && (
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="font-mono text-xs text-emerald-400 font-bold bg-slate-900 px-2 py-1 rounded border border-slate-800">
                        Code: {tx.voucherCode}
                      </span>
                      <button
                        onClick={() => handleCopy(tx.voucherCode!, tx.id)}
                        className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] flex items-center gap-1 font-semibold"
                      >
                        {copiedId === tx.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === tx.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  )}

                  <div className="text-[10px] text-slate-500 mt-1">{tx.createdAt}</div>
                </div>
              </div>

              {/* Amount badge */}
              <div className="text-right self-end sm:self-center">
                <div
                  className={`font-black text-base ${
                    tx.type === 'earn' ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {tx.type === 'earn' ? '+' : '-'}{tx.points.toLocaleString()} pts
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  {tx.type === 'withdraw' ? `Received ₹${tx.amountInInr}` : `≈ ₹${tx.amountInInr}`}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
