import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

import './styles.css';

// =========================
// API
// =========================

const api = axios.create({
  baseURL: 'http://localhost:8082/api'
});

// =========================
// Categories
// =========================

const cats = [
  'Food',
  'Rent',
  'Transport',
  'Shopping',
  'Bills',
  'Entertainment',
  'Health',
  'Salary',
  'Other'
];

// =========================
// App
// =========================

function App() {
  const [tx, setTx] = useState([]);

  const [sum, setSum] = useState({
    income: 0,
    expense: 0,
    balance: 0
  });

  // =========================
  // Form
  // =========================

  const [form, setForm] = useState({
    amount: '',
    type: 'EXPENSE',
    category: 'Food',
    description: '',
    transactionDate: new Date()
      .toISOString()
      .slice(0, 10)
  });

  // =========================
  // Edit state
  // =========================

  const [editingId, setEditingId] = useState(null);

  // =========================
  // Filter state
  // =========================

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [monthFilter, setMonthFilter] = useState('');

  // =========================
  // Sidebar navigation
  // =========================

  const [activeView, setActiveView] = useState('dashboard');

  const navigateTo = view => {
    setActiveView(view);

    const targetId = {
      dashboard: 'dashboard-section',
      transactions: 'transactions-section',
      analytics: 'analytics-section'
    }[view];

    document
      .getElementById(targetId)
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
  };

  // =========================
  // Load data
  // =========================

  const load = async () => {
    try {
      const [a, b] = await Promise.all([
        api.get('/transactions'),
        api.get('/dashboard/summary')
      ]);

      setTx(a.data);
      setSum(b.data);
    } catch (e) {
      console.error(e);

      alert(
        'Backend not connected. Start Spring Boot first.'
      );
    }
  };

  useEffect(() => {
    load();
  }, []);

  // =========================
  // Spending by category
  // =========================

  const catsData = useMemo(() => {
    return Object.entries(
      tx
        .filter(x => x.type === 'EXPENSE')
        .reduce((m, x) => {
          m[x.category] =
            (m[x.category] || 0) + Number(x.amount);

          return m;
        }, {})
    ).map(([name, value]) => ({
      name,
      value
    }));
  }, [tx]);

  // =========================
  // Monthly overview
  // =========================

  const monthly = useMemo(() => {
    const m = {};

    tx.forEach(x => {
      const k = x.transactionDate?.slice(0, 7);

      if (!k) return;

      m[k] ??= {
        month: k,
        Income: 0,
        Expense: 0
      };

      m[k][
        x.type === 'INCOME'
          ? 'Income'
          : 'Expense'
      ] += Number(x.amount);
    });

    return Object.values(m).sort((a, b) =>
      a.month.localeCompare(b.month)
    );
  }, [tx]);

  // =========================
  // FEATURE 3
  // Better Analytics
  // =========================

  // Top spending category
  const topSpendingCategory = useMemo(() => {
    if (catsData.length === 0) {
      return {
        name: '—',
        amount: 0
      };
    }

    return catsData.reduce((top, current) => {
      return current.value > top.value
        ? current
        : top;
    });
  }, [catsData]);

  // Average monthly expense
  const averageMonthlyExpense = useMemo(() => {
    if (monthly.length === 0) {
      return 0;
    }

    const totalExpense = monthly.reduce(
      (total, item) =>
        total + Number(item.Expense || 0),
      0
    );

    return totalExpense / monthly.length;
  }, [monthly]);

  // Savings rate
  const savingsRate = useMemo(() => {
    const income = Number(sum.income || 0);
    const expense = Number(sum.expense || 0);

    if (income <= 0) {
      return 0;
    }

    return ((income - expense) / income) * 100;
  }, [sum]);

  // =========================
  // Search + filters
  // =========================

  const filteredTx = useMemo(() => {
    return tx.filter(x => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        !searchText ||
        (x.description || '')
          .toLowerCase()
          .includes(searchText) ||
        (x.category || '')
          .toLowerCase()
          .includes(searchText);

      const matchesType =
        typeFilter === 'ALL' ||
        x.type === typeFilter;

      const matchesCategory =
        categoryFilter === 'ALL' ||
        x.category === categoryFilter;

      const matchesMonth =
        !monthFilter ||
        x.transactionDate?.startsWith(monthFilter);

      return (
        matchesSearch &&
        matchesType &&
        matchesCategory &&
        matchesMonth
      );
    });
  }, [
    tx,
    search,
    typeFilter,
    categoryFilter,
    monthFilter
  ]);

  // =========================
  // Save
  // =========================

  const save = async e => {
    e.preventDefault();

    if (!form.amount) {
      alert('Please enter an amount.');
      return;
    }

    try {
      const data = {
        ...form,
        amount: Number(form.amount)
      };

      if (editingId) {
        await api.put(
          '/transactions/' + editingId,
          data
        );

        alert(
          'Transaction updated successfully.'
        );
      } else {
        await api.post(
          '/transactions',
          data
        );
      }

      resetForm();
      load();

    } catch (error) {
      console.error(error);

      alert('Unable to save transaction.');
    }
  };

  // =========================
  // Edit
  // =========================

  const edit = x => {
    setEditingId(x.id);

    setForm({
      amount: x.amount,
      type: x.type,
      category: x.category,
      description: x.description || '',
      transactionDate: x.transactionDate
    });

    document
      .getElementById('transaction-form')
      ?.scrollIntoView({
        behavior: 'smooth'
      });
  };

  // =========================
  // Reset form
  // =========================

  const resetForm = () => {
    setEditingId(null);

    setForm({
      amount: '',
      type: 'EXPENSE',
      category: 'Food',
      description: '',
      transactionDate: new Date()
        .toISOString()
        .slice(0, 10)
    });
  };

  // =========================
  // Delete
  // =========================

  const del = async id => {
    if (confirm('Delete transaction?')) {
      try {
        await api.delete(
          '/transactions/' + id
        );

        load();

      } catch (error) {
        console.error(error);

        alert(
          'Unable to delete transaction.'
        );
      }
    }
  };

  // =========================
  // Clear filters
  // =========================

  const clearFilters = () => {
    setSearch('');
    setTypeFilter('ALL');
    setCategoryFilter('ALL');
    setMonthFilter('');
  };

  // =========================
  // Currency formatter
  // =========================

  const money = n =>
    '₹' +
    Number(n).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  // =========================
  // Render
  // =========================

  return (
    <div className="app">

      {/* Sidebar */}

      <aside>
        <h2>ExpensePro</h2>

        <p
          className={
            activeView === 'dashboard'
              ? 'active'
              : ''
          }
          onClick={() =>
            navigateTo('dashboard')
          }
        >
          Dashboard
        </p>

        <p
          className={
            activeView === 'transactions'
              ? 'active'
              : ''
          }
          onClick={() =>
            navigateTo('transactions')
          }
        >
          Transactions
        </p>

        <p
          className={
            activeView === 'analytics'
              ? 'active'
              : ''
          }
          onClick={() =>
            navigateTo('analytics')
          }
        >
          Analytics
        </p>
      </aside>

      {/* Main */}

      <main>

        {/* Header */}

        <header>
          <div>
            <small>
              PERSONAL FINANCE
            </small>

            <h1>
              Expense Dashboard
            </h1>

            <span>
              Track your money and understand
              your spending.
            </span>
          </div>

          <button
            onClick={() =>
              document
                .getElementById('amount')
                ?.focus()
            }
          >
            ＋ Add transaction
          </button>
        </header>

        {/* =========================
            Main Summary Cards
           ========================= */}

        <div
          id="dashboard-section"
          className="cards"
        >

          <Card
            title="Total Income"
            value={money(sum.income)}
          />

          <Card
            title="Total Expenses"
            value={money(sum.expense)}
          />

          <Card
            title="Balance"
            value={money(sum.balance)}
          />

        </div>

        {/* =========================
            FEATURE 3 ANALYTICS CARDS
           ========================= */}

        <div
          id="analytics-section"
          className="cards"
        >

          <Card
            title="Top Spending Category"
            value={
              topSpendingCategory.name === '—'
                ? '—'
                : `${topSpendingCategory.name} (${money(
                    topSpendingCategory.value
                  )})`
            }
          />

          <Card
            title="Average Monthly Expense"
            value={money(
              averageMonthlyExpense
            )}
          />

          <Card
            title="Savings Rate"
            value={`${savingsRate.toFixed(1)}%`}
          />

        </div>

        {/* =========================
            Charts
           ========================= */}

        <div className="charts">

          {/* Income vs Expense */}

          <Panel title="Income vs Expense">

            <ResponsiveContainer
              width="100%"
              height={260}
            >
              <BarChart
                data={monthly}
              >

                <XAxis
                  dataKey="month"
                />

                <YAxis />

                <Tooltip
                  formatter={value =>
                    money(value)
                  }
                />

                <Legend />

                <Bar
                  dataKey="Income"
                  name="Income"
                />

                <Bar
                  dataKey="Expense"
                  name="Expense"
                />

              </BarChart>
            </ResponsiveContainer>

          </Panel>

          {/* Spending by category */}

          <Panel title="Spending by category">

            <ResponsiveContainer
              width="100%"
              height={260}
            >
              <PieChart>

                <Pie
                  data={catsData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {catsData.map(
                    (x, i) => (
                      <Cell key={i} />
                    )
                  )}

                </Pie>

                <Tooltip
                  formatter={value =>
                    money(value)
                  }
                />

                <Legend />

              </PieChart>
            </ResponsiveContainer>

          </Panel>

        </div>

        {/* =========================
            Bottom Section
           ========================= */}

        <div
          id="transactions-section"
          className="bottom"
        >

          {/* Transactions */}

          <Panel title="Recent transactions">

            {/* Filters */}

            <div className="filters">

              <input
                type="text"
                placeholder="Search transactions..."
                value={search}
                onChange={e =>
                  setSearch(
                    e.target.value
                  )
                }
              />

              <select
                value={typeFilter}
                onChange={e =>
                  setTypeFilter(
                    e.target.value
                  )
                }
              >

                <option value="ALL">
                  All types
                </option>

                <option value="INCOME">
                  Income
                </option>

                <option value="EXPENSE">
                  Expense
                </option>

              </select>

              <select
                value={categoryFilter}
                onChange={e =>
                  setCategoryFilter(
                    e.target.value
                  )
                }
              >

                <option value="ALL">
                  All categories
                </option>

                {cats.map(c => (
                  <option
                    key={c}
                    value={c}
                  >
                    {c}
                  </option>
                ))}

              </select>

              <input
                type="month"
                value={monthFilter}
                onChange={e =>
                  setMonthFilter(
                    e.target.value
                  )
                }
              />

              <button
                type="button"
                onClick={clearFilters}
              >
                Clear
              </button>

            </div>

            {/* Table */}

            <table>

              <thead>

                <tr>

                  <th>
                    Date
                  </th>

                  <th>
                    Description
                  </th>

                  <th>
                    Category
                  </th>

                  <th>
                    Type
                  </th>

                  <th>
                    Amount
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredTx.map(x => (

                  <tr key={x.id}>

                    <td>
                      {x.transactionDate}
                    </td>

                    <td>
                      {x.description || '—'}
                    </td>

                    <td>
                      {x.category}
                    </td>

                    <td>
                      {x.type}
                    </td>

                    <td
  className={
    x.type === 'INCOME'
      ? 'income'
      : 'expense'
  }
>
  {x.type === 'INCOME' ? '+' : '-'}
  {money(x.amount)}
</td>

                    <td>

                      <button
                        className="edit"
                        onClick={() =>
                          edit(x)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete"
                        onClick={() =>
                          del(x.id)
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            {filteredTx.length === 0 && (
              <p>
                No transactions found.
              </p>
            )}

          </Panel>

          {/* Add / Edit Form */}

          <Panel
            title={
              editingId
                ? 'Edit transaction'
                : 'Add transaction'
            }
          >

            <form
              id="transaction-form"
              onSubmit={save}
            >

              <label>

                Amount

                <input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.amount}
                  onChange={e =>
                    setForm({
                      ...form,
                      amount:
                        e.target.value
                    })
                  }
                  required
                />

              </label>

              <label>

                Type

                <select
                  value={form.type}
                  onChange={e =>
                    setForm({
                      ...form,
                      type:
                        e.target.value
                    })
                  }
                >

                  <option value="EXPENSE">
                    Expense
                  </option>

                  <option value="INCOME">
                    Income
                  </option>

                </select>

              </label>

              <label>

                Category

                <select
                  value={form.category}
                  onChange={e =>
                    setForm({
                      ...form,
                      category:
                        e.target.value
                    })
                  }
                >

                  {cats.map(c => (

                    <option
                      key={c}
                      value={c}
                    >
                      {c}
                    </option>

                  ))}

                </select>

              </label>

              <label>

                Description

                <input
                  value={form.description}
                  onChange={e =>
                    setForm({
                      ...form,
                      description:
                        e.target.value
                    })
                  }
                />

              </label>

              <label>

                Date

                <input
                  type="date"
                  value={
                    form.transactionDate
                  }
                  onChange={e =>
                    setForm({
                      ...form,
                      transactionDate:
                        e.target.value
                    })
                  }
                  required
                />

              </label>

              <button type="submit">

                {editingId
                  ? 'Update transaction'
                  : 'Save transaction'}

              </button>

              {editingId && (

                <button
                  type="button"
                  onClick={resetForm}
                >
                  Cancel
                </button>

              )}

            </form>

          </Panel>

        </div>

      </main>

    </div>
  );
}

// =========================
// Card Component
// =========================

function Card(p) {
  return (
    <div className="card">

      <span>
        {p.title}
      </span>

      <strong>
        {p.value}
      </strong>

    </div>
  );
}

// =========================
// Panel Component
// =========================

function Panel(p) {
  return (
    <section className="panel">

      <h2>
        {p.title}
      </h2>

      {p.children}

    </section>
  );
}

// =========================
// React Root
// =========================

createRoot(
  document.getElementById('root')
).render(
  <App />
);
