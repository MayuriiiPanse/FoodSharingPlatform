import { IMG } from "../../api/client";

export default function MyDonations({ items=[], onDelete, onOpenChat }){
  return (
    <div className="grid cards">
      {items.map(f=>(
        <article className="card fade-in" key={f._id}>
          <div className="card-header spread">
            <div className="card-title">{f.title}</div>
            <span className="badge">{f.status}</span>
          </div>
          <div className="card-body">
            {f.image && <img src={IMG(f.image)} alt="" style={{width:"100%",borderRadius:10,marginBottom:10}}/>}
            <div style={{opacity:.8,marginBottom:8}}>{f.description}</div>
            <div className="kbd">{f.location?.address}</div>
          </div>
          <div className="card-actions">
            <button className="btn ghost" onClick={()=>onOpenChat?.(f)}>Open chat</button>
            <button className="btn danger" onClick={()=>onDelete?.(f)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}
