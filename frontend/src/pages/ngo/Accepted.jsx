import { useEffect, useState } from "react";
import { listFoods } from "../../api/foods";
import { useNavigate } from "react-router-dom";

export default function Accepted(){
  const [items,setItems]=useState([]);
  const nav = useNavigate();
  const load=async()=>{
    const res = await listFoods();
    setItems(res.items.filter(i=>i.status!=="Available"));
  };
  useEffect(()=>{ load(); },[]);
  return (
    <div className="grid cards">
      {items.map(f=>(
        <article className="card" key={f._id}>
          <div className="card-header spread">
            <div className="card-title">{f.title}</div>
            <span className="badge">{f.status}</span>
          </div>
          <div className="card-actions"><button className="btn ghost" onClick={()=>nav(`/chat/${f._id}`)}>Open chat</button></div>
        </article>
      ))}
    </div>
  );
}
