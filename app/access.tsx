"use client";
import React,{useState} from 'react';
import {KeyRound,LockKeyhole} from 'lucide-react';
export default function Access(){
 const [password,setPassword]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 async function login(e:React.FormEvent){e.preventDefault();setBusy(true);setError('');try{
  const r=await fetch('/api/game?action=player-login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password}),cache:'no-store'});
  const data=await r.json();if(!r.ok)throw Error(data.error??'No se pudo abrir el archivo.');window.location.reload();
 }catch(err){setError((err as Error).message);setBusy(false);}}
 return <div className="app access-gate"><header className="topbar"><div className="brand"><div className="brand-seal">028</div><span><strong>EXPEDIENTE</strong><small>ARCHIVO PRIVADO</small></span></div></header><div className="gate-backdrop"/><main className="author-login access-card"><span className="wax"><LockKeyhole/></span><span className="eyebrow gold">UNA INVITACIÓN PERSONAL</span><h1>Bienvenida, Diana.</h1><p>Una historia te espera detrás de esta puerta. Introduce la clave de tu invitación para abrir la mansión.</p><form onSubmit={login}><label className="answer-field"><span>Clave de acceso</span><input autoComplete="current-password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Tu clave privada" maxLength={250}/></label><button className="primary full" type="submit" disabled={busy}>{busy?'Abriendo la puerta…':'Entrar a la mansión'} <KeyRound size={18}/></button></form>{error&&<p className="error-message" role="alert">{error}</p>}</main></div>;
}
