import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/theme.css";
import "./styles/util.css";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DonorDashboard from "./pages/donor/DonorDashboard";
import NGODashboard from "./pages/ngo/NGODashboard";
import DonationChat from "./pages/chat/DonationChat";
import ProtectedRoute from "./routes/ProtectedRoute";
import { AuthProvider, useAuth } from "./context/AuthContext";
import NavBar from "./components/NavBar";

function HomeRedirect(){
  const { user } = useAuth();
  if (!user) return <Landing/>;
  return user.role === "Donor" ? <Navigate to="/donor" /> : <Navigate to="/ngo" />;
}

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path="/" element={<HomeRedirect/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/donor" element={<ProtectedRoute role="Donor"><DonorDashboard/></ProtectedRoute>} />
          <Route path="/ngo" element={<ProtectedRoute role="NGO"><NGODashboard/></ProtectedRoute>} />
          <Route path="/chat/:foodId" element={<ProtectedRoute><DonationChat/></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
