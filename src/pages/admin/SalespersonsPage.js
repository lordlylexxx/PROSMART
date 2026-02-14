import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import '../dashboard/Dashboard.css';

const SalespersonsPage = () => {
  const { getToken } = useAuth();
  const [salespersons, setSalespersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);

  const fetchList = async () => {
    try {
      setLoading(true);
      const token = getToken();
      const res = await fetch('/api/salespersons', { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Failed to load');
      const json = await res.json();
      setSalespersons(json.salespersons || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchList(); }, []); // eslint-disable-line

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const token = getToken();
      const res = await fetch('/api/salespersons', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.message || 'Failed to create');
      }
      setName(''); setEmail('');
      fetchList();
    } catch (err) {
      setError(err.message || 'Error');
    }
  };

  const handleImport = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const token = getToken();
      const form = new FormData();
      form.append('file', f);
      const res = await fetch('/api/salespersons/import', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: form });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.message || 'Import failed');
      }
      const json = await res.json();
      alert(`Imported ${json.createdCount} rows, skipped ${json.skippedCount}`);
      fetchList();
    } catch (err) {
      setError(err.message || 'Import failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete salesperson?')) return;
    try {
      const token = getToken();
      const res = await fetch(`/api/salespersons/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Delete failed');
      fetchList();
    } catch (err) {
      setError(err.message);
    }
  };

  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');

  const handleEdit = (sp) => {
    setEditing(sp._id);
    setEditName(sp.name || '');
    setEditEmail(sp.email || '');
  };

  const handleUpdate = async (id) => {
    try {
      const token = getToken();
      const res = await fetch(`/api/salespersons/${id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editName, email: editEmail })
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.message || 'Update failed');
      }
      setEditing(null);
      fetchList();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSendTest = async (to) => {
    try {
      const token = getToken();
      const res = await fetch('/api/system/send-test-email', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ to })
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.message || 'Test send failed');
      }
      alert('Test email queued/sent (check server logs)');
    } catch (err) {
      setError(err.message || 'Failed to send test');
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Salespersons</h1>
          <p>Manage salesperson list and emails for assignments</p>
        </div>
      </div>

      {error && <div className="error-alert"><strong>Error:</strong> {error}</div>}

      <div className="dashboard-container">
        <div className="dashboard-card">
          <div className="card-body">
            <form onSubmit={handleCreate} style={{display:'flex', gap:12, alignItems:'center', flexWrap:'wrap'}}>
              <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required className="form-input" style={{maxWidth:320}} />
              <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required className="form-input" style={{maxWidth:320}} />
              <button className="btn btn-primary" type="submit">Add</button>
              <label style={{display:'inline-flex', alignItems:'center', gap:8}} className="btn btn-outline">
                Import CSV
                <input type="file" accept="text/csv" onChange={handleImport} style={{display:'none'}} />
              </label>
            </form>
          </div>
        </div>

        <div style={{height:12}} />

        <div className="dashboard-card">
          <div className="card-body">
            <h3>List</h3>
            {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
              <div>
                <div style={{marginBottom:12}}>
                  <input placeholder="Search by name or email" value={query} onChange={e=>setQuery(e.target.value)} style={{width:'100%', padding:'8px'}} />
                </div>
                <ul style={{listStyle:'none', padding:0}}>
                  {salespersons.filter(sp => {
                    if (!query) return true;
                    const q = query.toLowerCase();
                    return (sp.name || '').toLowerCase().includes(q) || (sp.email || '').toLowerCase().includes(q);
                  }).map(sp => (
                    <li key={sp._id} style={{display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid var(--light-gray)'}}>
                      <div style={{flex:1}}>
                        {editing === sp._id ? (
                          <div style={{display:'flex', gap:8}}>
                            <input value={editName} onChange={e=>setEditName(e.target.value)} />
                            <input value={editEmail} onChange={e=>setEditEmail(e.target.value)} />
                            <button className="btn btn-sm" onClick={()=>handleUpdate(sp._id)}>Save</button>
                            <button className="btn btn-sm btn-outline" onClick={()=>setEditing(null)}>Cancel</button>
                          </div>
                        ) : (
                          <>
                            <strong>{sp.name}</strong>
                            <div style={{fontSize:13, color:'var(--medium-gray)'}}>{sp.email}</div>
                          </>
                        )}
                      </div>
                      <div style={{display:'flex', gap:8}}>
                        <button className="btn btn-sm" onClick={()=>handleSendTest(sp.email)}>Send Test</button>
                        <button className="btn btn-sm" onClick={()=>handleEdit(sp)}>Edit</button>
                        <button className="btn btn-sm btn-outline" onClick={()=>handleDelete(sp._id)}>Delete</button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalespersonsPage;
