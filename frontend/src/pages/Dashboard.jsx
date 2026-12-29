import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDashboardStats } from '../services/dashboard.service';
import StatusBadge from '../components/StatusBadge';

const INITIAL_STATS = {
  totalReports: 0,
  totalLost: 0,
  totalFound: 0,
  totalOpen: 0,
  totalReturned: 0,
  recentReports: [],
};

function Dashboard() {
  const [stats, setStats] = useState(INITIAL_STATS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchDashboardStats();
      setStats({
        totalReports: data.totalReports ?? 0,
        totalLost: data.totalLost ?? 0,
        totalFound: data.totalFound ?? 0,
        totalOpen: data.totalOpen ?? 0,
        totalReturned: data.totalReturned ?? 0,
        recentReports: Array.isArray(data.recentReports) ? data.recentReports : [],
      });
    } catch (err) {
      setError(err.message || 'Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const statCards = [
    {
      label: 'Total Item Reports',
      value: stats.totalReports,
      subtitle: 'All submitted records',
      accentClass: 'stat-accent-navy',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
    },
    {
      label: 'Total Lost Items',
      value: stats.totalLost,
      subtitle: 'Items reported missing',
      accentClass: 'stat-accent-red',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
    },
    {
      label: 'Total Found Items',
      value: stats.totalFound,
      subtitle: 'Items turned in on campus',
      accentClass: 'stat-accent-teal',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      label: 'Total Open Reports',
      value: stats.totalOpen,
      subtitle: 'Awaiting claim or match',
      accentClass: 'stat-accent-amber',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      label: 'Total Returned Items',
      value: stats.totalReturned,
      subtitle: 'Successfully resolved',
      accentClass: 'stat-accent-green',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="page-eyebrow">Campus Overview</span>
          <h1 className="page-title">Lost &amp; Found Dashboard</h1>
          <p className="page-subtitle">
            Monitor live lost and found item reports across campus facilities.
          </p>
        </div>
        <div className="page-header-actions">
          <Link to="/browse" className="btn btn-secondary">
            Browse Items
          </Link>
          <Link to="/report" className="btn btn-primary">
            + Report New Item
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <div>
            <strong>Error loading dashboard:</strong> {error}
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={loadDashboard}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading-state card" aria-live="polite">
          <div className="spinner" />
          <p>Loading live statistics from the database...</p>
        </div>
      ) : (
        <>
          <section className="stats-grid" aria-label="Dashboard statistics">
            {statCards.map((card) => (
              <div
                key={card.label}
                className={`card stat-card ${card.accentClass}`}
              >
                <div className="stat-card-header">
                  <span className="stat-label">{card.label}</span>
                  <span className="stat-icon" aria-hidden="true">
                    {card.icon}
                  </span>
                </div>
                <div className="stat-value">{card.value}</div>
                <div className="stat-subtitle">{card.subtitle}</div>
              </div>
            ))}
          </section>

          <section className="card recent-section" aria-label="Recent reports">
            <div className="section-header">
              <div>
                <h2>Recent Reports</h2>
                <p>Latest items submitted to the Campus Lost and Found database.</p>
              </div>
              <Link to="/browse" className="link-action">
                View all items &rarr;
              </Link>
            </div>

            {stats.recentReports.length === 0 ? (
              <div className="empty-inline">
                <p>No reports have been submitted yet.</p>
                <Link to="/report" className="btn btn-primary btn-sm">
                  Submit First Report
                </Link>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Report Type</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th className="text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentReports.map((item) => (
                      <tr key={item._id}>
                        <td className="cell-strong">{item.itemName}</td>
                        <td>
                          <StatusBadge status={item.reportType} />
                        </td>
                        <td>
                          <span className="category-chip">{item.category}</span>
                        </td>
                        <td>{item.location}</td>
                        <td>
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="text-right">
                          <Link
                            to={`/items/${item._id}`}
                            className="table-action-link"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default Dashboard;
