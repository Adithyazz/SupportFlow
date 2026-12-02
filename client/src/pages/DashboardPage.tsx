import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Clock3, CheckCircle2, CircleAlert, MessageSquareMore, Ticket as TicketIcon, Star, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api, getErrorMessage } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { StatusBadge, PriorityBadge } from '../components/StatusBadge';
import type { Metrics, Ticket } from '../types';

export default function DashboardPage() {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [recent, setRecent] = useState<Ticket[]>([]);
  const [rating, setRating] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/dashboard').then(({ data }) => {
      setMetrics(data.metrics);
      setRecent(data.recent);
      setRating(data.feedback.average_rating);
    }).catch(e => setError(getErrorMessage(e)));
  }, []);

  const total = metrics?.total ?? 0;
  const statusItems = useMemo(() => [
    { label: 'Open', value: metrics?.open ?? 0, color: 'blue' },
    { label: 'In progress', value: metrics?.in_progress ?? 0, color: 'violet' },
    { label: 'Waiting for customer', value: metrics?.waiting ?? 0, color: 'amber' },
    { label: 'Resolved', value: metrics?.resolved ?? 0, color: 'green' },
  ], [metrics]);
  const cards = [
    { label: 'Total tickets', value: metrics?.total ?? '—', icon: TicketIcon, tone: 'blue', note: 'All support requests' },
    { label: 'Open tickets', value: metrics?.open ?? '—', icon: CircleAlert, tone: 'violet', note: 'Awaiting attention' },
    { label: 'Resolved tickets', value: metrics?.resolved ?? '—', icon: CheckCircle2, tone: 'green', note: 'Successfully completed' },
    { label: 'Customer satisfaction', value: rating ? `${rating} / 5` : '—', icon: Star, tone: 'amber', note: 'Average feedback rating' },
  ];

  return <>
    <div className="dashboard-welcome">
      <div><span className="eyebrow">YOUR WORKSPACE</span><h2>Workspace overview</h2><p>Here’s what’s happening with your support workspace today.</p></div>
      {user?.role === 'CUSTOMER' && <Link className="button button-primary" to="/new-ticket"><Plus size={17}/> Create ticket</Link>}
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}

    <section className="metric-grid dashboard-metrics" aria-label="Ticket metrics">
      {cards.map(card => <article className={`metric-card redesigned-metric ${card.tone}`} key={card.label}>
        <div className={`metric-icon ${card.tone}`}><card.icon size={20}/></div>
        <span>{card.label}</span><strong>{card.value}</strong><small>{card.note}</small>
      </article>)}
    </section>

    <div className="dashboard-lower-grid">
      <section className="panel recent-panel redesigned-panel">
        <div className="panel-heading"><div><div className="panel-title-line"><span className="panel-title-icon"><MessageSquareMore size={21}/></span><div><h3>Recent tickets</h3><p>Latest support requests from your workspace.</p></div></div></div><Link to="/tickets" className="text-link">View all tickets <ArrowUpRight size={16}/></Link></div>
        {recent.length === 0 ? <div className="empty-state"><MessageSquareMore size={30}/><strong>No tickets yet</strong><span>Create a support ticket to get started.</span></div> : <div className="table-wrap dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Ticket</th><th>Status</th><th>Priority</th><th>Last updated</th></tr></thead><tbody>
          {recent.map(ticket => <tr key={ticket.id}>
            <td><Link className="ticket-title-link" to={`/tickets/${ticket.id}`}><strong>{ticket.title}</strong><small>{ticket.ticket_number}</small></Link></td>
            <td><StatusBadge status={ticket.status}/></td><td><PriorityBadge priority={ticket.priority}/></td>
            <td>{new Date(ticket.updated_at || Date.now()).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</td>
          </tr>)}
        </tbody></table></div>}
      </section>

      <aside className="dashboard-side-column">
        <section className="panel status-overview-panel">
          <div className="side-panel-heading"><div className="side-panel-icon"><Clock3 size={19}/></div><div><h3>Ticket overview</h3><p>Current request status</p></div></div>
          <div className="status-total"><strong>{metrics?.total ?? '—'}</strong><span>Total tickets</span></div>
          <div className="status-breakdown">{statusItems.map(item => <div className="status-breakdown-item" key={item.label}>
            <div className="status-breakdown-label"><span><i className={`status-dot ${item.color}`}/>{item.label}</span><strong>{metrics ? item.value : '—'}</strong></div>
            <div className="status-track"><span className={item.color} style={{ width: `${total ? Math.min(100, (item.value / total) * 100) : 0}%` }}/></div>
          </div>)}</div>
        </section>
        <section className="panel satisfaction-panel">
          <div className="side-panel-heading"><div className="side-panel-icon amber-icon"><Star size={19}/></div><div><h3>Customer voice</h3><p>Average feedback rating</p></div></div>
          <div className="satisfaction-score"><strong>{rating ?? '—'}</strong><span>/ 5</span></div>
          <p>Better support starts with listening.</p>
        </section>
      </aside>
    </div>
  </>;
}
