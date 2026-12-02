import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Inbox } from 'lucide-react';
import { api, getErrorMessage } from '../lib/api';
import { PriorityBadge, StatusBadge } from '../components/StatusBadge';
import type { Ticket, TicketStatus } from '../types';
import { useAuth } from '../context/AuthContext';
export default function TicketsPage() {
  const {user}=useAuth();
  const [tickets,setTickets]=useState<Ticket[]>([]); const [search,setSearch]=useState(''); const [status,setStatus]=useState(''); const [error,setError]=useState('');
  useEffect(()=>{const timer=setTimeout(()=>{api.get('/tickets',{params:{search,status:status||undefined}}).then(({data})=>setTickets(data.tickets)).catch(e=>setError(getErrorMessage(e)));},250);return()=>clearTimeout(timer);},[search,status]);
  return <><div className="page-heading"><div><span className="eyebrow">SUPPORT INBOX</span><h2>Tickets</h2><p>Find a request, check its status, or continue a conversation.</p></div>{user?.role==='CUSTOMER'&&<Link to="/new-ticket" className="button button-primary"><Plus size={17}/> New ticket</Link>}</div>
    <section className="panel table-panel"><div className="filter-bar"><label className="search-box"><Search size={17}/><input aria-label="Search tickets" placeholder="Search by title or ticket ID" value={search} onChange={e=>setSearch(e.target.value)}/></label><label className="select-label"><span className="sr-only">Filter by status</span><select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option><option value="OPEN">Open</option><option value="IN_PROGRESS">In progress</option><option value="WAITING_FOR_CUSTOMER">Waiting</option><option value="RESOLVED">Resolved</option><option value="CLOSED">Closed</option></select></label></div>
    {error&&<p className="form-error" role="alert">{error}</p>}
    {tickets.length===0?<div className="empty-state"><Inbox size={30}/><strong>No matching tickets</strong><span>Try changing your search or create a new ticket.</span></div>:<div className="table-wrap"><table><thead><tr><th>Ticket</th><th>Category</th><th>Status</th><th>Priority</th><th>Last updated</th><th><span className="sr-only">Open</span></th></tr></thead><tbody>{tickets.map(t=><tr key={t.id}><td><Link className="ticket-title-link" to={`/tickets/${t.id}`}><strong>{t.title}</strong><small>{t.ticket_number}</small></Link></td><td>{t.category||'General'}</td><td><StatusBadge status={t.status as TicketStatus}/></td><td><PriorityBadge priority={t.priority}/></td><td>{new Date(t.updated_at||Date.now()).toLocaleDateString()}</td><td><Link to={`/tickets/${t.id}`} className="row-open" aria-label={`Open ${t.ticket_number}`}>→</Link></td></tr>)}</tbody></table></div>}</section></>;
}
