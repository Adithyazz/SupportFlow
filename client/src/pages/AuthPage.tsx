import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageSquareMore, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../lib/api';

export default function AuthPage({mode}:{mode:'login'|'register'}) {
  const isRegister=mode==='register'; const {login,register}=useAuth(); const navigate=useNavigate();
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
  async function submit(event:FormEvent) { event.preventDefault(); setError(''); setBusy(true); try { if(isRegister) await register(name,email,password); else await login(email,password); navigate('/'); } catch(e) { setError(getErrorMessage(e)); } finally { setBusy(false); } }
  return <main className="auth-layout"><section className="auth-panel"><div className="brand auth-brand"><span className="brand-mark"><MessageSquareMore size={23} strokeWidth={2.5}/></span><span>Support<span className="brand-accent">Flow</span></span></div><div className="auth-copy"><span className="eyebrow">SUPPORT THAT MOVES YOU FORWARD</span><h1>{isRegister?'A better way to get help.':'Welcome back.'}</h1><p>{isRegister?'Create an account and keep every support conversation in one place.':'Sign in to manage your requests and keep things moving.'}</p></div><form className="auth-form" onSubmit={submit}>
    {isRegister&&<label>Full name<input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} required minLength={2} placeholder="Your name"/></label>}
    <label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label>
    <label>Password<input type="password" autoComplete={isRegister?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} placeholder="At least 8 characters"/></label>
    {error&&<p className="form-error" role="alert">{error}</p>}
    <button className="button button-primary button-full" disabled={busy}>{busy?'Please wait…':isRegister?'Create account':'Sign in'} <ArrowRight size={17}/></button>
  </form><p className="auth-switch">{isRegister?'Already have an account?':'New to SupportFlow?'} <Link to={isRegister?'/login':'/register'}>{isRegister?'Sign in':'Create an account'}</Link></p></section><aside className="auth-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card"><div className="art-card-top"><span className="art-icon"><MessageSquareMore/></span><span className="status status-in_progress">In progress</span></div><span className="eyebrow">TICKET #SF-20481</span><h2>Let’s get this sorted.</h2><p>Your support team is on it. Track updates and keep the conversation going.</p><div className="art-progress"><span/><span/><span/><span/></div><small>Support request · Updated just now</small></div><div className="art-caption">Every issue deserves a thoughtful answer.</div></aside></main>;
}
