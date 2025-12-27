import { useState } from 'react';
import { TrendingUp, DollarSign, Calendar, ArrowUpRight } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface ProfessionalChartProps {
  selectedPack: string | null;
}

const generateIncomeData = (packType: string | null, timeframe: 'daily' | 'weekly' | 'monthly') => {
  const dailyRates: Record<string, number> = {
    'Starter Pack': 2.5,
    'Professional Pack': 5.0,
    'Premium Pack': 10.0,
    'Elite Pack': 12.5,
  };

  const baseAmount = packType === 'Starter Pack' ? 300 
    : packType === 'Professional Pack' ? 2500
    : packType === 'Premium Pack' ? 7500
    : packType === 'Elite Pack' ? 50000
    : 2500;

  const rate = dailyRates[packType || 'Professional Pack'] || 5.0;
  const dailyIncome = (baseAmount * rate) / 100;

  if (timeframe === 'daily') {
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      const cumulative = dailyIncome * (i + 1);
      const variance = 1 + (Math.random() * 0.08 - 0.04);
      
      return {
        label: dayName,
        income: parseFloat((dailyIncome * variance).toFixed(2)),
        cumulative: parseFloat(cumulative.toFixed(2)),
      };
    });
  } else if (timeframe === 'weekly') {
    return Array.from({ length: 4 }, (_, i) => {
      const weeklyIncome = dailyIncome * 7;
      const cumulative = weeklyIncome * (i + 1);
      const variance = 1 + (Math.random() * 0.06 - 0.03);
      
      return {
        label: `Week ${i + 1}`,
        income: parseFloat((weeklyIncome * variance).toFixed(2)),
        cumulative: parseFloat(cumulative.toFixed(2)),
      };
    });
  } else {
    return Array.from({ length: 6 }, (_, i) => {
      const monthlyIncome = dailyIncome * 30;
      const cumulative = monthlyIncome * (i + 1);
      const variance = 1 + (Math.random() * 0.05 - 0.025);
      
      const date = new Date();
      date.setMonth(date.getMonth() - (5 - i));
      const monthName = date.toLocaleDateString('en-US', { month: 'short' });
      
      return {
        label: monthName,
        income: parseFloat((monthlyIncome * variance).toFixed(2)),
        cumulative: parseFloat(cumulative.toFixed(2)),
      };
    });
  }
};

export function ProfessionalChart({ selectedPack }: ProfessionalChartProps) {
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [viewType, setViewType] = useState<'income' | 'cumulative'>('income');
  
  if (!selectedPack) return null;

  const data = generateIncomeData(selectedPack, timeframe);
  const totalIncome = data.reduce((sum, d) => sum + d.income, 0);
  const avgIncome = totalIncome / data.length;
  const latestCumulative = data[data.length - 1].cumulative;

  const growthRate = selectedPack === 'Starter Pack' ? 2.5
    : selectedPack === 'Professional Pack' ? 5.0
    : selectedPack === 'Premium Pack' ? 10.0
    : selectedPack === 'Elite Pack' ? 12.5
    : 5.0;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/95 backdrop-blur-sm border-2 border-blue-400/50 rounded-xl p-4 shadow-2xl">
          <p className="text-blue-200 text-sm mb-2">{payload[0].payload.label}</p>
          {viewType === 'income' ? (
            <p className="text-white text-lg">
              <span className="text-green-400">+${payload[0].value.toFixed(2)}</span> USDT
            </p>
          ) : (
            <p className="text-white text-lg">
              <span className="text-purple-400">${payload[0].value.toFixed(2)}</span> Total
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/50 via-blue-900/30 to-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-blue-400/20 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-white text-xl mb-1 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-400" />
            Income Analytics
          </h3>
          <p className="text-blue-300 text-sm">Track your earnings performance</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {/* Timeframe Buttons */}
          <div className="flex gap-1 bg-white/5 rounded-lg p-1">
            {(['daily', 'weekly', 'monthly'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-4 py-2 rounded-md text-sm transition-all capitalize ${
                  timeframe === tf
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'text-blue-300 hover:bg-white/5'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          {/* View Type Toggle */}
          <div className="flex gap-1 bg-white/5 rounded-lg p-1">
            <button
              onClick={() => setViewType('income')}
              className={`px-4 py-2 rounded-md text-sm transition-all ${
                viewType === 'income'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                  : 'text-blue-300 hover:bg-white/5'
              }`}
            >
              Per Period
            </button>
            <button
              onClick={() => setViewType('cumulative')}
              className={`px-4 py-2 rounded-md text-sm transition-all ${
                viewType === 'cumulative'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'text-blue-300 hover:bg-white/5'
              }`}
            >
              Cumulative
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl p-5 border border-green-400/30 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-3">
            <DollarSign className="w-8 h-8 text-green-400" />
            <ArrowUpRight className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-green-200 text-sm mb-1">Total Earned</p>
          <p className="text-white text-2xl mb-1">${totalIncome.toFixed(2)}</p>
          <p className="text-green-300 text-xs">
            {timeframe === 'daily' ? 'Last 7 days' : timeframe === 'weekly' ? 'Last 4 weeks' : 'Last 6 months'}
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl p-5 border border-blue-400/30 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-3">
            <Calendar className="w-8 h-8 text-blue-400" />
            <ArrowUpRight className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-blue-200 text-sm mb-1">Average</p>
          <p className="text-white text-2xl mb-1">${avgIncome.toFixed(2)}</p>
          <p className="text-blue-300 text-xs">
            Per {timeframe === 'daily' ? 'day' : timeframe === 'weekly' ? 'week' : 'month'}
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-5 border border-purple-400/30 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-3">
            <TrendingUp className="w-8 h-8 text-purple-400" />
            <span className="text-purple-400 text-sm">Daily</span>
          </div>
          <p className="text-purple-200 text-sm mb-1">Growth Rate</p>
          <p className="text-white text-2xl mb-1">{growthRate}%</p>
          <p className="text-purple-300 text-xs">Consistent returns</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white/5 rounded-xl p-6 backdrop-blur-sm">
        <ResponsiveContainer width="100%" height={300}>
          {viewType === 'income' ? (
            <LineChart data={data}>
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="label" 
                stroke="#93c5fd" 
                tick={{ fill: '#93c5fd', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
              />
              <YAxis 
                stroke="#93c5fd" 
                tick={{ fill: '#93c5fd', fontSize: 12 }}
                width={70}
                axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone"
                dataKey="income" 
                stroke="url(#lineGradient)"
                strokeWidth={3}
                dot={{ r: 5, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 7, fill: '#10b981', strokeWidth: 3, stroke: '#fff' }}
              />
            </LineChart>
          ) : (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="100%" stopColor="#ec4899" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="label" 
                stroke="#93c5fd" 
                tick={{ fill: '#93c5fd', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
              />
              <YAxis 
                stroke="#93c5fd" 
                tick={{ fill: '#93c5fd', fontSize: 12 }}
                width={70}
                axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone"
                dataKey="cumulative" 
                stroke="#8b5cf6"
                strokeWidth={3}
                fill="url(#areaGradient)"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"></div>
          <span className="text-blue-200">Per Period Income</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
          <span className="text-blue-200">Cumulative Total</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-400"></div>
          <span className="text-blue-200">{growthRate}% Daily Growth</span>
        </div>
      </div>
    </div>
  );
}
