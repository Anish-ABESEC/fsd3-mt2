import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import ConfirmModal from '../components/ConfirmModal';
import { deleteItem, getItemById, updateItem } from '../services/item.service';

const STATUS_OPTIONS = ['Open', 'Claimed', 'Returned'];

const formatDate = (dateValue) => {
  if (!dateValue) return 'N/A';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const formatDateTime = (dateValue) => {
  if (!dateValue) return 'N/A';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Open');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isUpdating, setIsUpdating] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadItem = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getItemById(id);
      setItem(response.data);
      setSelectedStatus(response.data.status || 'Open');
    } catch (err) {
      setError(err.message || 'Unable to load item details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (!item) return;

    setIsUpdating(true);
    setFeedback({ type: '', message: '' });

    try {
      const response = await updateItem(item._id, { status: selectedStatus });
      setItem(response.data);
      setSelectedStatus(response.data.status);
      setFeedback({
        type: 'success',
        message: `Item status updated to "${response.data.status}" successfully.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to update item status.',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;

    setIsDeleting(true);
    setFeedback({ type: '', message: '' });

    try {
      await deleteItem(item._id);
      navigate('/browse', { replace: true });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to delete item report.',
      });
      setShowDeleteModal(false);
      setIsDeleting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="page-eyebrow">Item Record</span>
          <h1 className="page-title">
            {loading ? 'Loading Report...' : item ? item.itemName : 'Item Not Found'}
          </h1>
          <p className="page-subtitle">
            Review full report details and manage item claim or return status.
          </p>
        </div>
        <div className="page-header-actions">
          <Link to="/browse" className="btn btn-secondary">
            &larr; Back to Browse Items
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="loading-state card" aria-live="polite">
          <div className="spinner" />
          <p>Loading item report details...</p>
        </div>
      ) : error ? (
        <div className="card empty-state">
          <h3>Unable to Display Item</h3>
          <p>{error}</p>
          <div className="page-header-actions">
            <Link to="/browse" className="btn btn-primary">
              Return to Browse Items
            </Link>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={loadItem}
            >
              Retry
            </button>
          </div>
        </div>
      ) : item ? (
        <>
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

          <div className="details-layout">
            <div className="card details-main">
              <div className="details-badges">
                <StatusBadge status={item.reportType} />
                <span className="category-chip">{item.category}</span>
                <StatusBadge status={item.status} />
              </div>

              <section className="details-section">
                <h2>Description</h2>
                <p className="details-description">{item.description}</p>
              </section>

              <div className="form-divider" />

              <section className="details-section">
                <h2>Report Information</h2>
                <dl className="details-grid">
                  <div className="detail-item">
                    <dt>Item Name</dt>
                    <dd>{item.itemName}</dd>
                  </div>
                  <div className="detail-item">
                    <dt>Report Type</dt>
                    <dd>{item.reportType}</dd>
                  </div>
                  <div className="detail-item">
                    <dt>Category</dt>
                    <dd>{item.category}</dd>
                  </div>
                  <div className="detail-item">
                    <dt>Location</dt>
                    <dd>{item.location}</dd>
                  </div>
                  <div className="detail-item">
                    <dt>Report Date</dt>
                    <dd>{formatDate(item.reportDate)}</dd>
                  </div>
                  <div className="detail-item">
                    <dt>Current Status</dt>
                    <dd>
                      <StatusBadge status={item.status} />
                    </dd>
                  </div>
                </dl>
              </section>

              <div className="form-divider" />

              <section className="details-section">
                <h2>Student / Reporter Contact</h2>
                <dl className="details-grid">
                  <div className="detail-item">
                    <dt>Student Name</dt>
                    <dd>{item.studentName}</dd>
                  </div>
                  <div className="detail-item">
                    <dt>Roll Number</dt>
                    <dd>{item.rollNumber}</dd>
                  </div>
                  <div className="detail-item detail-item-full">
                    <dt>Contact Email</dt>
                    <dd>
                      <a
                        href={`mailto:${item.contactEmail}`}
                        className="email-link"
                      >
                        {item.contactEmail}
                      </a>
                    </dd>
                  </div>
                </dl>
              </section>

              <div className="details-timestamps">
                <span>Created: {formatDateTime(item.createdAt)}</span>
                <span>Last Updated: {formatDateTime(item.updatedAt)}</span>
              </div>
            </div>

            <aside className="details-sidebar">
              <div className="card status-panel">
                <h2>Status Management</h2>
                <p>
                  Update the resolution status of this report in the database.
                </p>

                <div className="current-status-box">
                  <span>Current Status</span>
                  <StatusBadge status={item.status} />
                </div>

                <form onSubmit={handleStatusUpdate} className="status-form">
                  <div className="form-group">
                    <label htmlFor="status-select">Update Status To</label>
                    <select
                      id="status-select"
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      disabled={isUpdating}
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-full"
                    disabled={isUpdating || selectedStatus === item.status}
                  >
                    {isUpdating ? 'Updating Status...' : 'Save Status Update'}
                  </button>
                </form>

                <div className="status-legend">
                  <p>
                    <strong>Open:</strong> Report is active and unresolved.
                  </p>
                  <p>
                    <strong>Claimed:</strong> Owner has been identified and
                    verification is in progress.
                  </p>
                  <p>
                    <strong>Returned:</strong> Item has been handed back to its
                    rightful owner.
                  </p>
                </div>
              </div>

              <div className="card danger-panel">
                <h3>Remove Report</h3>
                <p>
                  Permanently delete this record from the Campus Lost and Found
                  database.
                </p>
                <button
                  type="button"
                  className="btn btn-danger-outline btn-full"
                  onClick={() => setShowDeleteModal(true)}
                >
                  Delete Report
                </button>
              </div>
            </aside>
          </div>

          <ConfirmModal
            isOpen={showDeleteModal}
            title="Delete Item Report"
            message={`Are you sure you want to permanently delete "${item.itemName}"? This action cannot be undone.`}
            confirmLabel="Delete Report"
            isProcessing={isDeleting}
            onConfirm={handleDelete}
            onCancel={() => setShowDeleteModal(false)}
          />
        </>
      ) : null}
    </div>
  );
}

export default ItemDetails;
