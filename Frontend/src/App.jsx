import { useEffect, useMemo, useState } from 'react'
import {
  BriefcaseBusiness, Plus, Search, RefreshCw, Pencil, Trash2,
  CalendarDays, Building2, ChartNoAxesColumn, X, ExternalLink,
  CheckCircle2, AlertCircle, Filter, Clock3
} from 'lucide-react'

const API_BASE = 'http://localhost:8080/jobapplicationtracking'
const STATUSES = ['APPLIED', 'UNDER_REVIEW', 'INTERVIEW', 'SELECTED', 'REJECTED']
const emptyForm = {
  companyName: '', jobRole: '', applicationDate: new Date().toISOString().slice(0, 10),
  status: 'APPLIED', followUpDate: '', jobDescription: '', notes: ''
}

function dateLabel(value) {
  if (!value) return '—'
  const d = new Date(`${value}T00:00:00`)
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

function statusClass(status) {
  return (status || 'APPLIED').toLowerCase().replaceAll('_', '-')
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  })
  const bodyText = await response.text()
  if (!response.ok) {
    let message = bodyText || `Request failed (${response.status})`
    try { message = JSON.parse(bodyText).message || message } catch {}
    throw new Error(message)
  }
  if (!bodyText) return null
  try { return JSON.parse(bodyText) } catch { return bodyText }
}

export default function App() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')

  async function loadApplications() {
    setLoading(true)
    setError('')
    try {
      const data = await request('/Get')
      setApplications(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(`${e.message}. Check that Spring Boot is running on http://localhost:8080 and CORS allows http://localhost:5173.`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadApplications() }, [])

  const filtered = useMemo(() => applications.filter(item => {
    const text = `${item.companyName || ''} ${item.jobRole || ''} ${item.notes || ''}`.toLowerCase()
    return (statusFilter === 'ALL' || item.status === statusFilter) && text.includes(query.toLowerCase().trim())
  }), [applications, query, statusFilter])

  const counts = useMemo(() => ({
    total: applications.length,
    applied: applications.filter(a => a.status === 'APPLIED').length,
    interviews: applications.filter(a => a.status === 'INTERVIEW').length,
    selected: applications.filter(a => a.status === 'SELECTED').length
  }), [applications])

  function openCreate() {
    setEditingId(null); setForm({ ...emptyForm, applicationDate: new Date().toISOString().slice(0, 10) })
    setFormError(''); setModalOpen(true)
  }

  function openEdit(item) {
    setEditingId(item.id)
    setForm({
      companyName: item.companyName || '', jobRole: item.jobRole || '',
      applicationDate: item.applicationDate || '', status: item.status || 'APPLIED',
      followUpDate: item.followUpDate || '', jobDescription: item.jobDescription || '',
      notes: item.notes || ''
    })
    setFormError(''); setModalOpen(true)
  }

  function changeField(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function submitForm(e) {
    e.preventDefault()
    setFormError('')
    if (!form.companyName.trim() || !form.jobRole.trim() || !form.applicationDate || !form.status) {
      setFormError('Please complete company name, job role, application date and status.')
      return
    }
    if (form.followUpDate && form.followUpDate < form.applicationDate) {
      setFormError('Follow-up date cannot be earlier than the application date.')
      return
    }
    const payload = {
      ...form,
      companyName: form.companyName.trim(),
      jobRole: form.jobRole.trim(),
      jobDescription: form.jobDescription.trim(),
      notes: form.notes.trim(),
      followUpDate: form.followUpDate || null
    }
    setSaving(true)
    try {
      if (editingId !== null) {
        await request(`/Put/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) })
        setNotice('Application updated successfully.')
      } else {
        await request('/Post', { method: 'POST', body: JSON.stringify(payload) })
        setNotice('Application added successfully.')
      }
      setModalOpen(false)
      await loadApplications()
    } catch (e) {
      setFormError(e.message)
    } finally {
      setSaving(false)
    }
  }

  async function deleteApplication(item) {
    const yes = window.confirm(`Delete the ${item.companyName} application for ${item.jobRole}?`)
    if (!yes) return
    setError(''); setNotice('')
    try {
      await request(`/Delete/${item.id}`, { method: 'DELETE' })
      setNotice('Application deleted successfully.')
      await loadApplications()
    } catch (e) { setError(e.message) }
  }

  const upcoming = applications.filter(a => a.followUpDate && a.followUpDate >= new Date().toISOString().slice(0, 10)).length

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><BriefcaseBusiness size={21} /></div>
          <div><strong>FollowUpFlow</strong><span>JOB APPLICATION TRACKER</span></div>
        </div>
        <div className="top-actions">
          <span className="api-indicator"><i /> Local API</span>
          <button className="btn btn-primary" onClick={openCreate}><Plus size={17} /> Add application</button>
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">YOUR CAREER, ORGANIZED</p>
            <h1>Keep every opportunity <em>in sight.</em></h1>
            <p className="subheading">Track applications, stay on top of follow-ups, and move your job search forward.</p>
          </div>
          <button className="btn btn-light" onClick={loadApplications} disabled={loading}><RefreshCw size={16} className={loading ? 'spin' : ''} /> Refresh</button>
        </section>

        <section className="stats-grid">
          <StatCard icon={<BriefcaseBusiness />} label="Total applications" value={counts.total} tone="blue" />
          <StatCard icon={<Clock3 />} label="Applied" value={counts.applied} tone="amber" />
          <StatCard icon={<CalendarDays />} label="Interviews" value={counts.interviews} tone="violet" />
          <StatCard icon={<CheckCircle2 />} label="Selected" value={counts.selected} tone="green" />
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div><h2>Applications</h2><p>Manage and review your job search activity.</p></div>
            <span className="record-count">{filtered.length} records</span>
          </div>

          {notice && <div className="alert success"><CheckCircle2 size={17} />{notice}<button onClick={() => setNotice('')}><X size={15}/></button></div>}
          {error && <div className="alert error"><AlertCircle size={17}/><span>{error}</span><button onClick={() => setError('')}><X size={15}/></button></div>}

          <div className="toolbar">
            <label className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search company, role or notes..." /></label>
            <label className="filter-box"><Filter size={16}/><select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option value="ALL">All statuses</option>{STATUSES.map(s => <option key={s} value={s}>{s.replaceAll('_', ' ')}</option>)}</select></label>
          </div>

          {loading ? <div className="empty-state"><RefreshCw className="spin" size={25}/><p>Loading applications...</p></div> :
            filtered.length === 0 ? <div className="empty-state"><div className="empty-icon"><ChartNoAxesColumn size={25}/></div><h3>{applications.length ? 'No matching applications' : 'Your tracker is ready'}</h3><p>{applications.length ? 'Try another search or status filter.' : 'Add your first job application to get started.'}</p>{!applications.length && <button className="btn btn-primary" onClick={openCreate}><Plus size={16}/> Add first application</button>}</div> :
            <div className="table-wrap">
              <table>
                <thead><tr><th>COMPANY / ROLE</th><th>APPLIED ON</th><th>STATUS</th><th>FOLLOW-UP</th><th>NOTES</th><th className="actions-head">ACTIONS</th></tr></thead>
                <tbody>
                  {filtered.map(item => <tr key={item.id}>
                    <td><div className="company-cell"><div className="company-icon"><Building2 size={17}/></div><div><strong>{item.companyName}</strong><span>{item.jobRole}</span></div></div></td>
                    <td className="date-cell">{dateLabel(item.applicationDate)}</td>
                    <td><span className={`status-pill ${statusClass(item.status)}`}>{(item.status || '').replaceAll('_', ' ')}</span></td>
                    <td className="date-cell">{dateLabel(item.followUpDate)}</td>
                    <td className="notes-cell" title={item.notes || ''}>{item.notes || '—'}</td>
                    <td><div className="row-actions"><button title="Edit application" onClick={() => openEdit(item)}><Pencil size={16}/></button><button title="Delete application" className="delete-action" onClick={() => deleteApplication(item)}><Trash2 size={16}/></button></div></td>
                  </tr>)}
                </tbody>
              </table>
            </div>
          }
        </section>
        <div className="footer-note"><span><CalendarDays size={14}/> {upcoming} upcoming follow-up{upcoming === 1 ? '' : 's'}</span><span>FollowUpFlow · Job search workspace</span></div>
      </main>

      {modalOpen && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModalOpen(false) }}>
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="modal-header"><div><p className="eyebrow">{editingId !== null ? 'UPDATE RECORD' : 'NEW OPPORTUNITY'}</p><h2 id="modal-title">{editingId !== null ? 'Edit application' : 'Add application'}</h2></div><button className="icon-btn" onClick={() => setModalOpen(false)}><X size={19}/></button></div>
          <form onSubmit={submitForm}>
            <div className="form-grid">
              <label className="field"><span>Company name *</span><input name="companyName" value={form.companyName} onChange={changeField} maxLength="100" placeholder="e.g. Infosys" required /></label>
              <label className="field"><span>Job role *</span><input name="jobRole" value={form.jobRole} onChange={changeField} maxLength="100" placeholder="e.g. Java Developer" required /></label>
              <label className="field"><span>Application date *</span><input type="date" name="applicationDate" value={form.applicationDate} onChange={changeField} required /></label>
              <label className="field"><span>Status *</span><select name="status" value={form.status} onChange={changeField} required>{STATUSES.map(s => <option key={s} value={s}>{s.replaceAll('_', ' ')}</option>)}</select></label>
              <label className="field"><span>Follow-up date</span><input type="date" name="followUpDate" value={form.followUpDate} onChange={changeField} min={form.applicationDate} /></label>
              <label className="field full"><span>Job description</span><textarea name="jobDescription" value={form.jobDescription} onChange={changeField} maxLength="500" rows="2" placeholder="Briefly describe the role..." /></label>
              <label className="field full"><span>Notes</span><textarea name="notes" value={form.notes} onChange={changeField} maxLength="500" rows="2" placeholder="Recruiter details, interview notes, next steps..." /></label>
            </div>
            {formError && <div className="form-error"><AlertCircle size={16}/>{formError}</div>}
            <div className="modal-footer"><button type="button" className="btn btn-light" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editingId !== null ? 'Save changes' : 'Create application'}</button></div>
          </form>
        </section>
      </div>}
    </div>
  )
}

function StatCard({ icon, label, value, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><span>{label}</span><strong>{value}</strong></div></div>
}
