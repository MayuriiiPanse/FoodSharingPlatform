export default function Message({ text, mine, at }){
  return (
    <div className={`msg ${mine?"me":"other"}`}>
      <div>{text}</div>
      <div className="meta">{new Date(at).toLocaleTimeString()}</div>
    </div>
  );
}
