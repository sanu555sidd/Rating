import React, { useState } from 'react';
import { createReview } from '../../services/api';
import StarPicker from '../common/StarPicker';
import toast from 'react-hot-toast';

const AddReviewModal = ({ companyId, onClose, onSuccess }) => {
  const [form, setForm] = useState({ fullName: '', subject: '', reviewText: '', rating: 0 });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Required';
    if (!form.subject.trim()) e.subject = 'Required';
    if (!form.reviewText.trim()) e.reviewText = 'Required';
    if (!form.rating) e.rating = 'Please select a rating';
    return e;
  };

  const change = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await createReview(companyId, form);
      toast.success('Review submitted!');
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Add Review</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={submit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Your Rating *</label>
              <StarPicker value={form.rating} onChange={(r) => { setForm((p) => ({ ...p, rating: r })); setErrors((p) => ({ ...p, rating: '' })); }} />
              {errors.rating && <p className="form-error">{errors.rating}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input name="fullName" value={form.fullName} onChange={change} className="form-control" placeholder="Your full name" />
              {errors.fullName && <p className="form-error">{errors.fullName}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Subject *</label>
              <input name="subject" value={form.subject} onChange={change} className="form-control" placeholder="Review subject" />
              {errors.subject && <p className="form-error">{errors.subject}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Review *</label>
              <textarea name="reviewText" value={form.reviewText} onChange={change} className="form-control" rows={4} placeholder="Share your experience with this company..." />
              {errors.reviewText && <p className="form-error">{errors.reviewText}</p>}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddReviewModal;
