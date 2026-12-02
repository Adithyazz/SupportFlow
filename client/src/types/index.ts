export type Role = 'CUSTOMER' | 'AGENT' | 'ADMIN';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'WAITING_FOR_CUSTOMER' | 'RESOLVED' | 'CLOSED';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export interface User { id: number; name: string; email: string; role: Role }
export interface Category { id: number; name: string; description?: string }
export interface Ticket {
  id: number; ticket_number: string; title: string; description: string; status: TicketStatus;
  priority: Priority; category?: string; customer_name?: string; agent_name?: string; updated_at?: string; created_at?: string; assigned_agent_id?: number | null; customer_id?: number;
}
export interface Comment { id: number; body: string; author_name: string; author_role: Role; created_at: string; is_internal: boolean }
export interface Metrics { total: number; open: number; in_progress: number; waiting: number; resolved: number }
