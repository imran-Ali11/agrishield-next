'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Loader2 } from 'lucide-react';

interface RateEntry {
  cropName: string;
  marketCity: string;
  pricePerMaund: number;
  rateDate: string;
}

const COLORS = ['#16a34a','#15803d','#166534','#14532d','#065f46','#047857','#059669','#10b981'];

export default function MarketRatesChart() {
  const [data, setData] = useState<RateEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/farmers/market-rates')
      .then(r => r.json())
      .then(d => Array.isArray(d) ? setData(d) : null)
      .finally(() => setLoading(false));
  }, []);

  const chartData = data.map(r => ({
    name: r.cropName,
    price: r.pricePerMaund,
    city: r.marketCity,
  }));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp className="text-amber-600" size={20} />
        <h2 className="text-lg font-semibold text-gray-800">Market Rates / مارکیٹ ریٹس</h2>
        <span className="ml-auto text-xs text-gray-400">Rs per maund</span>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-48 gap-2 text-gray-400">
          <Loader2 size={20} className="animate-spin" />
          <span className="text-sm">Loading rates...</span>
        </div>
      ) : data.length === 0 ? (
        <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
          No market rate data available. Run the seed script first.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: '#6b7280' }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#9ca3af' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={v => `${(v/1000).toFixed(0)}k`}
            />
            <Tooltip
              formatter={(value, _name, props: any) => [
                `Rs ${Number(value).toLocaleString()} / maund`,
                `${props?.payload?.name ?? ''} — ${props?.payload?.city ?? ''}`,
              ]}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e5e7eb',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              cursor={{ fill: '#f0fdf4' }}
            />
            <Bar dataKey="price" radius={[6, 6, 0, 0]}>
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
