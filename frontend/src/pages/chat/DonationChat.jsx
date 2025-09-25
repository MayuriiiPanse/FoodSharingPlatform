import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getChatByFood } from "../../api/chat";
import { getSocket } from "../../socket";
import ChatWindow from "../../components/Chat/ChatWindow";

export default function DonationChat(){
  const { foodId } = useParams();
  const { user } = useAuth();
  const [initial,setInitial]=useState([]);

  useEffect(()=>{
    (async()=>{
      setInitial([]);
      const res = await getChatByFood(foodId, user.token);
      setInitial(res.items);
    })();
  },[foodId, user.token]);

  const socket = useMemo(()=>getSocket(user._id),[user._id]);

  const send = (text, ack) => {
    socket.emit("send-message", { foodId, text, receiverId: "unknown" }, (reply)=> ack?.(reply));
  };

  return (
    <div className="container" style={{paddingTop:24}}>
      <ChatWindow socket={socket} userId={user._id} room={foodId} initial={initial} onSend={send}/>
    </div>
  );
}
