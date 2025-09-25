import Browse from "./Browse";
import Accepted from "./Accepted";

export default function NGODashboard(){
  return (
    <div className="container" style={{paddingTop:24}}>
      <div className="grid" style={{gap:18}}>
        <article className="card">
          <div className="card-header"><div className="card-title">Available donations</div></div>
          <div className="card-body"><Browse/></div>
        </article>
        <article className="card">
          <div className="card-header"><div className="card-title">Accepted</div></div>
          <div className="card-body"><Accepted/></div>
        </article>
      </div>
    </div>
  );
}
