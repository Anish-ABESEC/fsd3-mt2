import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemList from '../components/ItemList';
import ConfirmModal from '../components/ConfirmModal';
import { deleteItem, getItems } from '../services/item.service';

const REPORT_TYPES = ['All', 'Lost', 'Found'];
const CATEGORIES = [
  'All',
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const [itemToDelete, setItemToDelete] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getItems({
        search: debouncedSearch,
        reportType,
        category,
      });
      setItems(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch item reports.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, reportType, category]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setDebouncedSearch('');
    setReportType('All');
    setCategory('All');
  };

  const hasActiveFilters =
    Boolean(searchTerm.trim()) || reportType !== 'All' || category !== 'All';

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;

    setDeletingId(itemToDelete._id);
    setFeedback({ type: '', message: '' });

    try {
      await deleteItem(itemToDelete._id);
      setFeedback({
        type: 'success',
        message: `Report "${itemToDelete.itemName}" was deleted successfully.`,
      });
      setItemToDelete(null);
      await loadItems();
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to delete item report.',
      });
      setItemToDelete(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="page-eyebrow">Campus Registry</span>
          <h1 className="page-title">Browse Lost &amp; Found Items</h1>
          <p className="page-subtitle">
            Search and filter submitted item reports, inspect details, or manage
            existing records.
          </p>
        </div>
        <div className="page-header-actions">
          <Link to="/report" className="btn btn-primary">
            + Report New Item
          </Link>
        </div>
      </div>

      {feedback.message && (
        <div
          className={`alert ${
            feedback.type === 'success' ? 'alert-success' : 'alert-error'
          }`}
          role="status"
        >
          <div>{feedback.message}</div>
          <button
            type="button"
            className="btn-close"
            onClick={() => setFeedback({ type: '', message: '' })}
            aria-label="Dismiss message"
          >
            &times;
          </button>
        </div>
      )}

      <section className="card filter-bar" aria-label="Search and filter items">
        <div className="filter-group filter-search">
          <label htmlFor="search-items">Search by Item Name</label>
          <div className="search-input-wrap">
            <input
              id="search-items"
              type="search"
              placeholder="Search items (e.g., ID Card, Phone, Bottle)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="filter-group">
          <label htmlFor="filter-type">Report Type</label>
          <select
            id="filter-type"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <div className="filter-reset-wrap">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleClearFilters}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          <div>
            <strong>Error:</strong> {error}
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={loadItems}
          >
            Retry
          </button>
        </div>
      )}

      <div className="results-summary">
        <span>
          {loading
            ? 'Loading reports...'
            : `Showing ${items.length} ${items.length === 1 ? 'report' : 'reports'}`}
        </span>
      </div>

      {loading ? (
        <div className="loading-state card" aria-live="polite">
          <div className="spinner" />
          <p>Fetching reported items from the database...</p>
        </div>
      ) : (
        <ItemList
          items={items}
          onDeleteClick={(item) => setItemToDelete(item)}
          deletingId={deletingId}
        />
      )}

      <ConfirmModal
        isOpen={Boolean(itemToDelete)}
        title="Delete Item Report"
        message={
          itemToDelete
            ? `Are you sure you want to permanently delete "${itemToDelete.itemName}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Report"
        isProcessing={Boolean(deletingId)}
        onConfirm={handleConfirmDelete}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
}

export default BrowseItems;
