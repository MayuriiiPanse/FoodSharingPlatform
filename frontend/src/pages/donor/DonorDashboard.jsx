import { useEffect, useState } from "react";
import { listFoods, deleteFood } from "../../api/foods";
import { useAuth } from "../../context/AuthContext";
import FoodForm from "./FoodForm";
import MyDonations from "./MyDonations";
import { useNavigate } from "react-router-dom";
import { getSocket } from "../../socket";

export default function DonorDashboard(){
  const { token, user } = useAuth();
  const [items,setItems]=useState([]);
  const nav = useNavigate();

  const load=async()=>{
    const res = await listFoods();
    setItems(res.items.filter(i => String(i.donor) === String(user._id)));
  };

  useEffect(()=>{ load(); },[]);

  useEffect(()=>{
    const s = getSocket(user._id);
    const onNew = ()=>load();
    const onUpd = ()=>load();
    const onDel = ()=>load();
    s.on("food:new", onNew);
    s.on("food:update", onUpd);
    s.on("food:delete", onDel);
    return ()=>{ s.off("food:new", onNew); s.off("food:update", onUpd); s.off("food:delete", onDel); };
  },[user._id]);

  return (
    <div className="container" style={{paddingTop:24}}>
      <div className="grid" style={{gap:18}}>
        <article className="card">
          <div className="card-header"><div className="card-title">Post a donation</div></div>
          <div className="card-body">
            <FoodForm onCreated={(f)=>setItems((p)=>[f,...p])}/>
          </div>
        </article>

        <MyDonations
          items={items}
          onDelete={async (f)=>{ await deleteFood(f._id, token); load(); }}
          onOpenChat={(f)=> nav(`/chat/${f._id}`)}
        />
      </div>
    </div>
  );
}
