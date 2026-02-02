
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon, trend, trendUp }) => {
  return (
    <div className="bg-[#111111] border border-white/5 p-3 sm:p-6 rounded-xl sm:rounded-2xl hover:border-emerald-500/30 transition-all">
      <div className="flex items-center justify-between mb-1.5 sm:mb-4">
        <div className="p-1 sm:p-2.5 bg-emerald-500/10 rounded-lg sm:rounded-xl shrink-0">
          <Icon className="w-3 sm:w-5 sm:h-5 text-emerald-500" />
        </div>
        {trend && (
          <span className={`text-[7px] sm:text-xs font-black px-1.5 py-0.5 rounded-full ${trendUp ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
            {trend}
          </span>
        )}
      </div>
      <p className="text-gray-500 text-[8px] sm:text-sm mb-0.5 truncate uppercase font-bold tracking-widest">{label}</p>
      <p className="text-md sm:text-2xl font-black text-white truncate uppercase tracking-tighter">{value}</p>
    </div>
  );
};

export default StatCard;
