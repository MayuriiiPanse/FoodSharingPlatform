import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getSocket, closeSocket } from "../socket";

const AuthCtx = createContext(null);
const KEY = "fs_user";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(()=> {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  });
  const token = user?.token;

  useEffect(()=>{
    if (user?._id) getSocket(user._id);
    return () => closeSocket();
  }, [user?._id]);

  const login = (payload) => {
    localStorage.setItem(KEY, JSON.stringify(payload));
    setUser(payload);
  };
  const logout = () => {
    localStorage.removeItem(KEY);
    setUser(null);
  };

  const value = useMemo(()=>({ user, token, login, logout }), [user, token]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
};

export const useAuth = ()=> useContext(AuthCtx);
