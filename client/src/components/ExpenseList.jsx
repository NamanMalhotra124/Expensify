import React from 'react';
import api from '../api/axios';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const ExpenseList = ({ expenses, onDeleted }) => {
  const handleDelete = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);
      onDeleted(id);
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="card p-8 text-center text-sand/50 text-sm">
        No entries yet. Add your first one to get started.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((exp) => (
        <div key={exp._id} className="entry-card p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-paper text-sm font-semibold">{exp.type === 'income' ? exp.businessName || exp.title : exp.title}</p>
            <div className="mt-2 flex flex-wrap gap-2 text-xs text-sand/60">
              <span className="pill">{exp.type === 'income' ? 'Income' : exp.category}</span>
              <span>{new Date(exp.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
            {exp.notes && <p className="mt-2 text-sand/50 text-sm">{exp.notes}</p>}
          </div>
          <div className="flex items-center gap-4">
            <span className={`text-sm font-semibold ${exp.type === 'income' ? 'text-moss' : 'text-clay'}`}>
              {exp.type === 'income' ? '+' : '-'}
              {formatINR(exp.amount)}
            </span>
            <button onClick={() => handleDelete(exp._id)} className="text-sand/40 hover:text-clay text-xs">
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
