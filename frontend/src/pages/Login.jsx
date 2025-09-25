import { useState } from "react";
import { login as apiLogin } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import Toast from "../components/Toast";

export default function Login(){
  const { user, login } = useAuth();
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");

  if (user) return <Navigate to="/" replace />;

  const onSubmit = async (e)=>{
    e.preventDefault();
    setBusy(true); setErr("");
    try{
      const res = await apiLogin({ email, password });
      login({ ...res.user, token: res.token });
    }catch(e){ setErr(e.message); }finally{ setBusy(false); }
  };

  return (
    <div className="container" style={{maxWidth:420,paddingTop:60}}>
      <div className="card">
        <div className="card-header"><div className="card-title">Welcome back</div></div>
        <div className="card-body">
          <form className="grid" onSubmit={onSubmit} style={{gap:12}}>
            <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
            <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
            {err && <Toast text={err} tone="error"/>}
            <button className="btn" disabled={busy}>{busy?"Signing in...":"Sign in"}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
