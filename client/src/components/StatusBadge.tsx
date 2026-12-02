import type { TicketStatus, Priority } from '../types';
export function StatusBadge({status}:{status:TicketStatus}) {
  const labels:Record<TicketStatus,string>={OPEN:'Open',IN_PROGRESS:'In progress',WAITING_FOR_CUSTOMER:'Waiting',RESOLVED:'Resolved',CLOSED:'Closed'};
  return <span className={`status status-${status.toLowerCase()}`}>{labels[status]}</span>;
}
export function PriorityBadge({priority}:{priority:Priority}) { return <span className={`priority priority-${priority.toLowerCase()}`}>{priority.toLowerCase()}</span>; }
