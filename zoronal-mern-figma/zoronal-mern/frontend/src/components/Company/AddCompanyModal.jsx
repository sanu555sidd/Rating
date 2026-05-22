import React, { useState } from 'react';
import { createCompany } from '../../services/api';
import toast from 'react-hot-toast';

const init = { name: '', address: '', city: '', foundedOn: '', description: '' };

const AddCompanyModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState(init);
  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.address.trim()) e.address = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.foundedOn.trim()) e.foundedOn = 'Required';
    return e;
  };

  const change = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const handleLogo = (e) => {
    const f = e.target.files[0];
    if (f) { setLogo(f); setPreview(URL.createObjectURL(f)); }
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (logo) fd.append('logo', logo);
      await createCompany(fd);
      toast.success('Company added!');
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add company');
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Add New Company</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={submit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Company Name *</label>
              <input name="name" value={form.name} onChange={change} className="form-control" placeholder="e.g. Graffersid Web and App Development" />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Address *</label>
              <input name="address" value={form.address} onChange={change} className="form-control" placeholder="e.g. 816, Shekhar Central, Manorama Ganj..." />
              {errors.address && <p className="form-error">{errors.address}</p>}
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">City *</label>
                <input name="city" value={form.city} onChange={change} className="form-control" placeholder="e.g. Indore" />
                {errors.city && <p className="form-error">{errors.city}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Founded On *</label>
                <input name="foundedOn" value={form.foundedOn} onChange={change} className="form-control" placeholder="e.g. 01-01-2016" />
                {errors.foundedOn && <p className="form-error">{errors.foundedOn}</p>}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea name="description" value={form.description} onChange={change} className="form-control" rows={3} placeholder="Brief company description..." />
            </div>
            <div className="form-group">
              <label className="form-label">Company Logo</label>
              <input type="file" accept="image/*" onChange={handleLogo} className="form-control" />
              {preview && <img src={preview} alt="preview" className="logo-preview-img" />}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Adding...' : '+ Add Company'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCompanyModal;
