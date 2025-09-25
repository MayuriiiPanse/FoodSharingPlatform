import { Link } from "react-router-dom";
export default function Hero(){
  return (
    <div className="hero">
      <div className="container">
        <h1>Give food a second life</h1>
        <p>Connect donors and NGOs with real-time coordination, the modern way.</p>
        <div className="row" style={{justifyContent:"center"}}>
          <Link className="btn" to="/signup">Get started</Link>
          <Link className="btn ghost" to="/login">I have an account</Link>
        </div>
      </div>
    </div>
  );
}
