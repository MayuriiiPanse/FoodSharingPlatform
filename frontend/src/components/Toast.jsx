export default function Toast({ text, tone="info" }){
  const color = tone==="error" ? "salmon" : tone==="success" ? "lightgreen" : "#9fd";
  return <div className="kbd" style={{color, padding:"6px 0"}}>{text}</div>;
}
