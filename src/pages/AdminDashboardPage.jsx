import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Download,
  ExternalLink,
  Eye,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { adminFetch, clearAdminToken, getAdminToken } from '../utils/adminAuth';
import './AdminDashboardPage.css';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'resolved', label: 'Resolved' },
];

function formatDateDDMMYYYY(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

function formatTime(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [consultations, setConsultations] = useState([]);
  const [counts, setCounts] = useState({ total: 0, new: 0, contacted: 0, resolved: 0 });
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [updatingId, setUpdatingId] = useState('');

  const handleSignOut = useCallback(() => {
    clearAdminToken();
    navigate('/admin/login', { replace: true });
  }, [navigate]);

  const loadConsultations = useCallback(
    async (statusVal = statusFilter, queryVal = searchQuery) => {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams();
        if (statusVal !== 'all') params.set('status', statusVal);
        if (queryVal.trim()) params.set('q', queryVal.trim());
        const qs = params.toString();
        const res = await adminFetch(`/consultations${qs ? `?${qs}` : ''}`);
        if (res.status === 401) {
          handleSignOut();
          return;
        }
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Failed to load consultations.');
        }
        setConsultations(data.consultations || []);
        if (data.counts) setCounts(data.counts);
      } catch (err) {
        setError(err.message || 'Could not load consultation submissions.');
      } finally {
        setLoading(false);
      }
    },
    [handleSignOut, searchQuery, statusFilter]
  );

  useEffect(() => {
    let active = true;
    async function init() {
      const token = getAdminToken();
      if (!token) {
        navigate('/admin/login', { replace: true });
        return;
      }
      try {
        const meRes = await adminFetch('/me');
        if (meRes.status === 401) {
          handleSignOut();
          return;
        }
        const meData = await meRes.json();
        if (active && meData.admin) {
          setAdmin(meData.admin);
        }
        await loadConsultations('all', '');
      } catch {
        if (active) setError('Unable to reach server.');
      }
    }
    init();
    return () => {
      active = false;
    };
  }, [handleSignOut, loadConsultations, navigate]);

  const handleStatusChange = async (id, nextStatus) => {
    setUpdatingId(id);
    try {
      const res = await adminFetch(`/consultations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.status === 401) {
        handleSignOut();
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Status update failed.');
      }
      await loadConsultations(statusFilter, searchQuery);
      if (selectedItem?._id === id) {
        setSelectedItem(data.consultation);
      }
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdatingId('');
    }
  };

  const handleDelete = async (id, fullName) => {
    if (!window.confirm(`Delete consultation request from "${fullName}"?`)) {
      return;
    }
    setUpdatingId(id);
    try {
      const res = await adminFetch(`/consultations/${id}`, {
        method: 'DELETE',
      });
      if (res.status === 401) {
        handleSignOut();
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Delete failed.');
      }
      if (selectedItem?._id === id) {
        setSelectedItem(null);
      }
      await loadConsultations(statusFilter, searchQuery);
    } catch (err) {
      setError(err.message || 'Failed to delete consultation.');
    } finally {
      setUpdatingId('');
    }
  };

  const handleDownloadAttachment = async (item) => {
    try {
      const res = await adminFetch(`/consultations/${item._id}/attachment`);
      if (res.status === 401) {
        handleSignOut();
        return;
      }
      if (!res.ok) {
        throw new Error('Could not download attachment.');
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = item.attachmentName || 'attachment';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message || 'Attachment download failed.');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadConsultations(statusFilter, searchQuery);
  };

  return (
    <div className="admin-dash-page">
      <header className="admin-dash-topbar">
        <div className="admin-dash-brand">
          <img src="/Medglobe-LOGO.png" alt="Med Globe Healthcare Solutions" />
          <span className="admin-dash-pill">Admin Portal</span>
        </div>

        <div className="admin-dash-user-area">
          {admin && (
            <div className="admin-dash-user-meta">
              <span className="admin-dash-user-name">{admin.name}</span>
              <span className="admin-dash-user-email">{admin.email}</span>
            </div>
          )}
          <Link to="/" className="admin-topbar-btn">
            <ExternalLink size={14} /> View Site
          </Link>
          <button type="button" className="admin-topbar-btn logout" onClick={handleSignOut}>
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </header>

      <main className="admin-dash-main">
        <div className="admin-dash-heading-row">
          <div>
            <h1 className="admin-dash-heading">Consultation Submissions</h1>
            <p className="admin-dash-sub">
              Review incoming client inquiries, update outreach status, and download attachments.
            </p>
          </div>
        </div>

        <section className="admin-stats-grid" aria-label="Consultation counts">
          {[
            { key: 'all', label: 'Total Requests', value: counts.total },
            { key: 'new', label: 'New', value: counts.new },
            { key: 'contacted', label: 'Contacted', value: counts.contacted },
            { key: 'resolved', label: 'Resolved', value: counts.resolved },
          ].map((card) => (
            <button
              key={card.key}
              type="button"
              className={`admin-stat-card ${statusFilter === card.key ? 'active' : ''}`}
              onClick={() => {
                setStatusFilter(card.key);
                loadConsultations(card.key, searchQuery);
              }}
            >
              <div className="admin-stat-label">{card.label}</div>
              <div className="admin-stat-value">{card.value}</div>
            </button>
          ))}
        </section>

        <section className="admin-toolbar">
          <form className="admin-search-box" onSubmit={handleSearchSubmit}>
            <Search size={16} className="admin-search-icon" />
            <input
              type="text"
              className="admin-search-input"
              placeholder="Search by name, email, phone, subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <div className="admin-filter-group">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`admin-filter-tab ${statusFilter === opt.value ? 'active' : ''}`}
                onClick={() => {
                  setStatusFilter(opt.value);
                  loadConsultations(opt.value, searchQuery);
                }}
              >
                {opt.label}
              </button>
            ))}
            <button
              type="button"
              className="admin-refresh-btn"
              onClick={() => loadConsultations(statusFilter, searchQuery)}
              disabled={loading}
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
        </section>

        {error && <div className="admin-error-box">{error}</div>}

        <section className="admin-table-card">
          {loading ? (
            <div className="admin-empty-state">
              <Loader2 size={28} className="animate-spin mx-auto mb-2" />
              <p>Loading consultation submissions...</p>
            </div>
          ) : consultations.length === 0 ? (
            <div className="admin-empty-state">
              <p>No consultation submissions found for this filter.</p>
            </div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Submitted</th>
                    <th>Client</th>
                    <th>Subject / Country</th>
                    <th>Requirements</th>
                    <th>Attachment</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {consultations.map((item) => (
                    <tr key={item._id}>
                      <td style={{ whiteSpace: 'nowrap', color: '#60646c', fontSize: '13px' }}>
                        <div style={{ fontWeight: 600, color: '#1c2024' }}>
                          {formatDateDDMMYYYY(item.createdAt)}
                        </div>
                        {item.createdAt && (
                          <div style={{ fontSize: '11.5px', color: '#80838d' }}>
                            {formatTime(item.createdAt)}
                          </div>
                        )}
                      </td>
                      <td>
                        <div className="admin-client-name">{item.fullName}</div>
                        <div className="admin-client-sub">{item.email}</div>
                        {item.phone && <div className="admin-client-sub">{item.phone}</div>}
                      </td>
                      <td>{item.subject || <span style={{ color: '#9ca3af' }}>—</span>}</td>
                      <td>
                        <div className="admin-req-preview">
                          {item.requirements || <span style={{ color: '#9ca3af' }}>No details</span>}
                        </div>
                      </td>
                      <td>
                        {item.attachmentPath ? (
                          <button
                            type="button"
                            className="admin-refresh-btn"
                            onClick={() => handleDownloadAttachment(item)}
                            title={item.attachmentName}
                          >
                            <Download size={13} /> File
                          </button>
                        ) : (
                          <span style={{ color: '#9ca3af', fontSize: '13px' }}>None</span>
                        )}
                      </td>
                      <td>
                        <select
                          className={`admin-status-select status-${item.status || 'new'}`}
                          value={item.status || 'new'}
                          disabled={updatingId === item._id}
                          onChange={(e) => handleStatusChange(item._id, e.target.value)}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="resolved">Resolved</option>
                        </select>
                      </td>
                      <td>
                        <div className="admin-actions-cell">
                          <button
                            type="button"
                            className="admin-icon-btn"
                            title="View full details"
                            onClick={() => setSelectedItem(item)}
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            type="button"
                            className="admin-icon-btn danger"
                            title="Delete submission"
                            disabled={updatingId === item._id}
                            onClick={() => handleDelete(item._id, item.fullName)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {selectedItem && (
        <div className="admin-modal-backdrop" onClick={() => setSelectedItem(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 style={{ fontSize: '17px', fontWeight: 700 }}>Consultation Details</h2>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                style={{ background: 'transparent', border: 'none', color: '#ffffff' }}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="admin-modal-body">
              <div className="admin-detail-row">
                <span className="admin-detail-label">Full Name</span>
                <span className="admin-detail-value">{selectedItem.fullName}</span>
              </div>
              <div className="admin-detail-row">
                <span className="admin-detail-label">Email</span>
                <span className="admin-detail-value">{selectedItem.email}</span>
              </div>
              <div className="admin-detail-row">
                <span className="admin-detail-label">Phone</span>
                <span className="admin-detail-value">{selectedItem.phone || '—'}</span>
              </div>
              <div className="admin-detail-row">
                <span className="admin-detail-label">Subject</span>
                <span className="admin-detail-value">{selectedItem.subject || '—'}</span>
              </div>
              <div className="admin-detail-row">
                <span className="admin-detail-label">Status</span>
                <span className="admin-detail-value" style={{ textTransform: 'capitalize' }}>
                  {selectedItem.status || 'new'}
                </span>
              </div>
              <div className="admin-detail-row">
                <span className="admin-detail-label">Submitted</span>
                <span className="admin-detail-value">
                  {selectedItem.createdAt
                    ? `${formatDateDDMMYYYY(selectedItem.createdAt)}, ${formatTime(selectedItem.createdAt)}`
                    : '—'}
                </span>
              </div>
              <div className="admin-detail-row" style={{ borderBottom: 'none' }}>
                <span className="admin-detail-label">Requirements</span>
                <span className="admin-detail-value">{selectedItem.requirements || '—'}</span>
              </div>
              {selectedItem.attachmentPath && (
                <div>
                  <button
                    type="button"
                    className="admin-refresh-btn"
                    onClick={() => handleDownloadAttachment(selectedItem)}
                  >
                    <Download size={14} /> Download {selectedItem.attachmentName || 'Attachment'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
