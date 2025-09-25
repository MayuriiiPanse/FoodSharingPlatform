export default function Card({ title, children, actions, tag }){
  return (
    <article className="card fade-in">
      <div className="card-header spread">
        <div className="row" style={{gap:10}}>
          {tag && <span className="badge">{tag}</span>}
          <div className="card-title">{title}</div>
        </div>
        {actions}
      </div>
      <div className="card-body">{children}</div>
    </article>
  );
}
