import React, { useState } from 'react';
import api from '../api/axios';

const CATEGORIES = ['Food', 'Transport', 'Housing', 'Utilities', 'Entertainment', 'Health', 'Shopping', 'Education', 'Other'];

const ExpenseForm = ({ onCreated }) => {
  const [form, setForm] = useState({
    title: '',
    businessName: '',
    amount: '',
    category: 'Food',
    type: 'expense',
    date: new Date().toISOString().slice(0, 10),
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        title: form.type === 'income' ? form.businessName || form.title : form.title,
        businessName: form.businessName,
        amount: Number(form.amount),
        category: form.category,
        type: form.type,
        date: form.date,
        notes: form.notes,
      };
      const { data } = await api.post('/expenses', payload);
      onCreated(data);
      setForm({ title: '', businessName: '', amount: '', category: 'Food', type: 'expense', date: new Date().toISOString().slice(0, 10), notes: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add entry');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-5 space-y-3">
      <h2 className="font-display text-xl text-paper mb-2">Add entry</h2>

      {error && <p className="text-sm text-clay">{error}</p>}

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setForm({ ...form, type: 'expense' })}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
            form.type === 'expense' ? 'bg-clay text-paper' : 'bg-[#1B2326] text-sand/60'
          }`}
        >
          Expense
        </button>
        <button
          type="button"
          onClick={() => setForm({ ...form, type: 'income' })}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
            form.type === 'income' ? 'bg-moss text-paper' : 'bg-[#1B2326] text-sand/60'
          }`}
        >
          Income
        </button>
      </div>

      {form.type === 'income' ? (
        <input
          type="text"
          name="businessName"
          value={form.businessName}
          onChange={handleChange}
          placeholder="Business name"
          className="input-field"
          required
        />
      ) : (
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="What was it for?"
          className="input-field"
          required
        />
      )}

      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          name="amount"
          value={form.amount}
          onChange={handleChange}
          placeholder="Amount (₹)"
          min="0"
          step="0.01"
          className="input-field"
          required
        />
        <input type="date" name="date" value={form.date} onChange={handleChange} className="input-field" required />
      </div>

      {form.type === 'expense' && (
        <select name="category" value={form.category} onChange={handleChange} className="input-field">
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      )}

      <input
        type="text"
        name="notes"
        value={form.notes}
        onChange={handleChange}
        placeholder="Notes (optional)"
        className="input-field"
      />

      <button type="submit" disabled={submitting} className="btn-primary w-full">
        {submitting ? 'Adding...' : 'Add entry'}
      </button>
    </form>
  );
};

export default ExpenseForm;
