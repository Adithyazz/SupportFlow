import { render, screen } from '@testing-library/react';
import { StatusBadge } from './StatusBadge';
describe('StatusBadge',()=>{test('shows a readable label for ticket status',()=>{render(<StatusBadge status="IN_PROGRESS"/>);expect(screen.getByText('In progress')).toBeInTheDocument();});});
