import { useState } from "react";
import { postFood } from "../../api/foods";
import { useAuth } from "../../context/AuthContext";
import Toast from "../../components/Toast";

export default function FoodForm({ onCreated }){
  const { token } = useAuth();
  const [title,setTitle]=useState("");
  const [description,setDescription]=useState("");
  const [address,setAddress]=useState("");
  const [expiresAt,setExpiresAt]=useState("");
  const [image,setImage]=useState(null);
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");

  const submit=async(e)=>{
    e.preventDefault();
    setBusy(true); setErr("");
    try{
      const fd = new FormData();
      fd.append("title",title);
      fd.append("description",description);
      fd.append("location[address]",address);
      fd.append("expiresAt",expiresAt);
      if (image) fd.append("image", image);
      const res = await postFood(fd, token);
      onCreated?.(res.food);
      setTitle("");setDescription("");setAddress("");setExpiresAt("");setImage(null);
    }catch(e){ setErr(e.message); }finally{ setBusy(false); }
  };

  return (
    <form className="grid" style={{gap:12}} onSubmit={submit}>
      <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)}/>
      <textarea className="textarea" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)}/>
      <input className="input" placeholder="Pickup address" value={address} onChange={e=>setAddress(e.target.value)}/>
      <input className="input" type="datetime-local" value={expiresAt} onChange={e=>setExpiresAt(e.target.value)}/>
      <input className="input" type="file" accept="image/*" onChange={e=>setImage(e.target.files?.[0]||null)}/>
      {err && <Toast text={err} tone="error"/>}
      <button className="btn" disabled={busy}>{busy?"Posting...":"Post donation"}</button>
    </form>
  );
}
