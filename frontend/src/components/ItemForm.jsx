import { useState } from 'react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getTodayDate = () => new Date().toISOString().split('T')[0];

const createInitialFormState = () => ({
  itemName: '',
  description: '',
  reportType: 'Lost',
  category: 'Electronics',
  location: '',
  reportDate: getTodayDate(),
  studentName: '',
  rollNumber: '',
  contactEmail: '',
});

function ItemForm({ onSubmit, isSubmitting = false }) {
  const [formData, setFormData] = useState(createInitialFormState);
  const [errors, setErrors] = useState({});

  const validate = (data) => {
    const nextErrors = {};

    if (!data.itemName.trim()) {
      nextErrors.itemName = 'Item name is required.';
    }
    if (!data.description.trim()) {
      nextErrors.description = 'Description is required.';
    }
    if (!['Lost', 'Found'].includes(data.reportType)) {
      nextErrors.reportType = 'Please select Lost or Found.';
    }
    if (!CATEGORIES.includes(data.category)) {
      nextErrors.category = 'Please select a valid category.';
    }
    if (!data.location.trim()) {
      nextErrors.location = 'Location is required.';
    }
    if (!data.reportDate) {
      nextErrors.reportDate = 'Report date is required.';
    }
    if (!data.studentName.trim()) {
      nextErrors.studentName = 'Student name is required.';
    }
    if (!data.rollNumber.trim()) {
      nextErrors.rollNumber = 'Roll number is required.';
    }
    if (!data.contactEmail.trim()) {
      nextErrors.contactEmail = 'Contact email is required.';
    } else if (!EMAIL_REGEX.test(data.contactEmail.trim())) {
      nextErrors.contactEmail = 'Please enter a valid email address.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      reportType: formData.reportType,
      category: formData.category,
      location: formData.location.trim(),
      reportDate: formData.reportDate,
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim().toLowerCase(),
    };

    const succeeded = await onSubmit(payload);
    if (succeeded) {
      setFormData(createInitialFormState());
      setErrors({});
    }
  };

  const handleReset = () => {
    setFormData(createInitialFormState());
    setErrors({});
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <div className="form-section-header">
          <h2>Item Information</h2>
          <p>Provide accurate details to help match the item quickly.</p>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="itemName">
              Item Name <span className="required-mark">*</span>
            </label>
            <input
              id="itemName"
              name="itemName"
              type="text"
              placeholder="e.g., Dell Laptop Charger, Blue Backpack"
              value={formData.itemName}
              onChange={handleChange}
              className={errors.itemName ? 'input-error' : ''}
              disabled={isSubmitting}
              required
            />
            {errors.itemName && <span className="field-error">{errors.itemName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reportType">
              Report Type <span className="required-mark">*</span>
            </label>
            <select
              id="reportType"
              name="reportType"
              value={formData.reportType}
              onChange={handleChange}
              className={errors.reportType ? 'input-error' : ''}
              disabled={isSubmitting}
              required
            >
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
            {errors.reportType && (
              <span className="field-error">{errors.reportType}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="category">
              Category <span className="required-mark">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={errors.category ? 'input-error' : ''}
              disabled={isSubmitting}
              required
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && <span className="field-error">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reportDate">
              Report Date <span className="required-mark">*</span>
            </label>
            <input
              id="reportDate"
              name="reportDate"
              type="date"
              value={formData.reportDate}
              onChange={handleChange}
              className={errors.reportDate ? 'input-error' : ''}
              disabled={isSubmitting}
              required
            />
            {errors.reportDate && (
              <span className="field-error">{errors.reportDate}</span>
            )}
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="location">
              Campus Location <span className="required-mark">*</span>
            </label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="e.g., Central Library 2nd Floor, Block B Room 204"
              value={formData.location}
              onChange={handleChange}
              className={errors.location ? 'input-error' : ''}
              disabled={isSubmitting}
              required
            />
            {errors.location && <span className="field-error">{errors.location}</span>}
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="description">
              Description <span className="required-mark">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              placeholder="Describe distinguishing features such as color, brand, stickers, or contents..."
              value={formData.description}
              onChange={handleChange}
              className={errors.description ? 'input-error' : ''}
              disabled={isSubmitting}
              required
            />
            {errors.description && (
              <span className="field-error">{errors.description}</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-divider" />

      <div className="form-section">
        <div className="form-section-header">
          <h2>Reporter Details</h2>
          <p>Contact information used to verify ownership or arrange pickup.</p>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="studentName">
              Student Name <span className="required-mark">*</span>
            </label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="Enter full name"
              value={formData.studentName}
              onChange={handleChange}
              className={errors.studentName ? 'input-error' : ''}
              disabled={isSubmitting}
              required
            />
            {errors.studentName && (
              <span className="field-error">{errors.studentName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="rollNumber">
              Roll Number <span className="required-mark">*</span>
            </label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g., 22CSE045"
              value={formData.rollNumber}
              onChange={handleChange}
              className={errors.rollNumber ? 'input-error' : ''}
              disabled={isSubmitting}
              required
            />
            {errors.rollNumber && (
              <span className="field-error">{errors.rollNumber}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="contactEmail">
              Contact Email <span className="required-mark">*</span>
            </label>
            <input
              id="contactEmail"
              name="contactEmail"
              type="email"
              placeholder="student@university.edu"
              value={formData.contactEmail}
              onChange={handleChange}
              className={errors.contactEmail ? 'input-error' : ''}
              disabled={isSubmitting}
              required
            />
            {errors.contactEmail && (
              <span className="field-error">{errors.contactEmail}</span>
            )}
          </div>

          <div className="form-group">
            <label>Initial Status</label>
            <div className="status-readonly-note">
              <span className="badge badge-status-open">
                <span className="badge-dot" aria-hidden="true" />
                Open
              </span>
              <span>Assigned automatically upon submission</span>
            </div>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <Link to="/" className="btn btn-secondary">
          Back to Dashboard
        </Link>
        <div className="form-actions-right">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleReset}
            disabled={isSubmitting}
          >
            Clear Form
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting Report...' : 'Submit Item Report'}
          </button>
        </div>
      </div>
    </form>
  );
}

export default ItemForm;
