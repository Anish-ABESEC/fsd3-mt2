import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const formatDate = (dateValue) => {
  if (!dateValue) return 'N/A';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const truncateText = (text, maxLength = 110) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
};

function ItemList({ items, onDeleteClick, deletingId = null }) {
  if (!items || items.length === 0) {
    return (
      <div className="card empty-state">
        <div className="empty-state-icon" aria-hidden="true">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <h3>No item reports found</h3>
        <p>
          Try adjusting your search or filter criteria, or submit a new lost or
          found item report.
        </p>
        <Link to="/report" className="btn btn-primary">
          Report an Item
        </Link>
      </div>
    );
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article key={item._id} className="card item-card">
          <div className="item-card-top">
            <div className="item-card-badges">
              <StatusBadge status={item.reportType} />
              <span className="category-chip">{item.category}</span>
            </div>
            <StatusBadge status={item.status} />
          </div>

          <h3 className="item-card-title">{item.itemName}</h3>
          <p className="item-card-desc">{truncateText(item.description)}</p>

          <dl className="item-meta-list">
            <div className="item-meta-row">
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div className="item-meta-row">
              <dt>Report Date</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
            <div className="item-meta-row">
              <dt>Reported By</dt>
              <dd>{item.studentName}</dd>
            </div>
          </dl>

          <div className="item-card-actions">
            <Link to={`/items/${item._id}`} className="btn btn-primary btn-sm">
              View Details
            </Link>
            <button
              type="button"
              className="btn btn-danger-outline btn-sm"
              onClick={() => onDeleteClick(item)}
              disabled={deletingId === item._id}
            >
              {deletingId === item._id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
