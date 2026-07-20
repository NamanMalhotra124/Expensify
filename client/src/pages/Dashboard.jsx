import React, { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import ExpenseChart from '../components/ExpenseChart';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ byCategory: [], totalIncome: 0, totalExpense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [expRes, summaryRes] = await Promise.all([api.get('/expenses'), api.get('/expenses/summary')]);
      setExpenses(expRes.data);
      setSummary(summaryRes.data);
    } catch (err) {
      console.error('Failed to load dashboard data', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreated = (newExpense) => {
    setExpenses((prev) => [newExpense, ...prev]);
    fetchData(); // refresh summary too
  };

  const handleDeleted = (id) => {
    setExpenses((prev) => prev.filter((e) => e._id !== id));
    fetchData();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="card stat-card p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="pill">Income</span>
            <span className="text-xs text-sand/50">This month</span>
          </div>
          <p className="text-sand/50 text-xs uppercase tracking-wide">Total income</p>
          <p className="text-2xl font-display text-moss mt-2">{formatINR(summary.totalIncome)}</p>
        </div>
        <div className="card stat-card p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="pill">Expense</span>
            <span className="text-xs text-sand/50">Tracked</span>
          </div>
          <p className="text-sand/50 text-xs uppercase tracking-wide">Total expense</p>
          <p className="text-2xl font-display text-clay mt-2">{formatINR(summary.totalExpense)}</p>
        </div>
        <div className="card stat-card p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="pill">Balance</span>
            <span className="text-xs text-sand/50">Net</span>
          </div>
          <p className="text-sand/50 text-xs uppercase tracking-wide">Balance</p>
          <p className="text-2xl font-display text-paper mt-2">{formatINR(summary.balance)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <ExpenseForm onCreated={handleCreated} />
          <ExpenseChart data={summary.byCategory} />
        </div>
        <div className="lg:col-span-2">
          <h2 className="section-title mb-4">Recent entries</h2>
          {loading ? (
            <div className="card p-8 text-center text-sand/50 text-sm">Loading...</div>
          ) : (
            <ExpenseList expenses={expenses} onDeleted={handleDeleted} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
