import { useState } from "react";
import { signup as apiSignup } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import Toast from "../components/Toast";

export default function Signup(){
  const { user, login } = useAuth();
  const [form,setForm]=useState({ username:"", email:"", password:"", role:"Donor" });
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");

  if (user) return <Navigate to="/" replace />;

  const onSubmit = async (e)=>{
    e.preventDefault();
    setBusy(true); setErr("");
    try{
      const res = await apiSignup(form);
      login({ ...res.user, token: res.token });
    }catch(e){ setErr(e.message); }finally{ setBusy(false); }
  };

  return (
    <div className="container" style={{maxWidth:520,paddingTop:60}}>
      <div className="card">
        <div className="card-header"><div className="card-title">Create an account</div></div>
        <div className="card-body">
          <form className="grid" onSubmit={onSubmit} style={{gap:12}}>
            <input className="input" placeholder="Username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})}/>
            <input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
            <input className="input" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
            <select className="select" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
              <option>Donor</option>
              <option>NGO</option>
            </select>
            {err && <Toast text={err} tone="error"/>}
            <button className="btn" disabled={busy}>{busy?"Creating...":"Create account"}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
