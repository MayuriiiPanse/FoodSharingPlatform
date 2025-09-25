import { useEffect, useState } from "react";
import { listFoods, acceptDonation } from "../../api/foods";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { IMG } from "../../api/client";
import { getSocket } from "../../socket";

export default function Browse(){
  const { token, user } = useAuth();
  const [items,setItems]=useState([]);
  const nav = useNavigate();

  const load=async()=>{
    const res = await listFoods();
    setItems(res.items.filter(i=>i.status==="Available"));
  };

  useEffect(()=>{ load(); },[]);

  useEffect(()=>{
    const s = getSocket(user._id);
    const onNew = ()=>load();
    const onUpd = ()=>load();
    s.on("food:new", onNew);
    s.on("food:update", onUpd);
    return ()=>{ s.off("food:new", onNew); s.off("food:update", onUpd); };
  },[user._id]);

  return (
    <section className="grid cards">
      {items.map(f=>(
        <article className="card" key={f._id}>
          <div className="card-header spread">
            <div className="card-title">{f.title}</div>
            <span className="badge">{f.status}</span>
          </div>
          <div className="card-body">
            {f.image && <img src={IMG(f.image)} alt="" style={{width:"100%",borderRadius:10,marginBottom:10}}/>}
            <div style={{opacity:.85}}>{f.description}</div>
            <div className="kbd" style={{marginTop:6}}>{f.location?.address}</div>
          </div>
          <div className="card-actions">
            <button className="btn" onClick={async()=>{
              await acceptDonation(f._id, token);
              nav(`/chat/${f._id}`);
            }}>Accept & chat</button>
          </div>
        </article>
      ))}
    </section>
  );
}
