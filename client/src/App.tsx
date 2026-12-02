import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AppShell from './components/AppShell';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import TicketsPage from './pages/TicketsPage';
import NewTicketPage from './pages/NewTicketPage';
import TicketDetailPage from './pages/TicketDetailPage';
import NotFoundPage from './pages/NotFoundPage';
function GuestRoute({children}:{children:React.ReactNode}){const {user,loading}=useAuth();if(loading)return <div className="screen-center">Loading…</div>;return user?<Navigate to="/" replace/>:<>{children}</>;}
function AppRoutes(){return <Routes><Route path="/login" element={<GuestRoute><AuthPage mode="login"/></GuestRoute>}/><Route path="/register" element={<GuestRoute><AuthPage mode="register"/></GuestRoute>}/><Route element={<ProtectedRoute/>}><Route element={<AppShell/>}><Route index element={<DashboardPage/>}/><Route path="/tickets" element={<TicketsPage/>}/><Route path="/new-ticket" element={<NewTicketPage/>}/><Route path="/tickets/:id" element={<TicketDetailPage/>}/></Route></Route><Route path="*" element={<NotFoundPage/>}/></Routes>;}
export default function App(){return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>;}
