import { useState } from 'react';
import { Link } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [createdItemId, setCreatedItemId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setSuccessMessage('');
    setCreatedItemId('');
    setErrorMessage('');

    try {
      const response = await createItem(formData);
      setSuccessMessage(
        `Report for "${response.data?.itemName || formData.itemName}" submitted successfully with status Open.`
      );
      setCreatedItemId(response.data?._id || '');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    } catch (err) {
      setErrorMessage(
        err.message || 'Failed to submit item report. Please try again.'
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="page-eyebrow">New Submission</span>
          <h1 className="page-title">Report a Lost or Found Item</h1>
          <p className="page-subtitle">
            Complete the form below to register an item in the campus database.
            New reports are automatically marked as <strong>Open</strong>.
          </p>
        </div>
        <div className="page-header-actions">
          <Link to="/" className="btn btn-secondary">
            &larr; Dashboard
          </Link>
        </div>
      </div>

      {successMessage && (
        <div className="alert alert-success" role="status">
          <div>
            <strong>Success!</strong> {successMessage}
          </div>
          <div className="alert-actions">
            {createdItemId && (
              <Link to={`/items/${createdItemId}`} className="btn btn-secondary btn-sm">
                View Report
              </Link>
            )}
            <Link to="/browse" className="btn btn-primary btn-sm">
              Browse Items
            </Link>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="alert alert-error" role="alert">
          <div>
            <strong>Submission failed:</strong> {errorMessage}
          </div>
        </div>
      )}

      <ItemForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </div>
  );
}

export default ReportItem;
