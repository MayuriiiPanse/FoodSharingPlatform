import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar(){
  const { user, logout } = useAuth();
  const loc = useLocation();
  return (
    <header className="toolbar">
      <div className="container spread" style={{padding:"12px 20px"}}>
        <Link to="/" className="row" style={{gap:10}}>
          <div className="avatar" />
          <strong>ShareBites</strong>
        </Link>
        <nav className="row" style={{gap:10}}>
          {user ? (
            <>
              {user.role==="Donor" && <Link to="/donor" className="badge">Donor</Link>}
              {user.role==="NGO" && <Link to="/ngo" className="badge">NGO</Link>}
              <button className="btn ghost" onClick={logout}>Logout</button>
            </>
          ):(
            <>
              {loc.pathname!="/login" && <Link className="btn ghost" to="/login">Login</Link>}
              {loc.pathname!="/signup" && <Link className="btn" to="/signup">Sign up</Link>}
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
