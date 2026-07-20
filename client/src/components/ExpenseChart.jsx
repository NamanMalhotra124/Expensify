import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#3A5A40', '#B0532C', '#E4DCC8', '#6B8F71', '#C97B4C', '#8C7A54', '#4A6670', '#A3785A', '#5C7A5C'];

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const ExpenseChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="card p-8 text-center text-sand/50 text-sm">
        No spending data yet — your category breakdown will appear here.
      </div>
    );
  }

  const chartData = data.map((d) => ({ name: d._id, value: d.total }));

  return (
    <div className="card p-5">
      <h2 className="font-display text-xl text-paper mb-4">Spending by category</h2>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={(entry) => entry.name}>
            {chartData.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => formatINR(value)} contentStyle={{ background: '#1B2326', border: '1px solid #2A3438', borderRadius: 8 }} />
          <Legend wrapperStyle={{ fontSize: 12, color: '#E4DCC8' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;
