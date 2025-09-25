import { useEffect, useRef, useState } from "react";
import Message from "./Message";

export default function ChatWindow({ socket, userId, room, initial=[], onSend }){
  const [messages,setMessages]=useState(initial);
  const [text,setText]=useState("");
  const [typing,setTyping]=useState(false);
  const listRef=useRef(null);

  useEffect(()=>{
    if (!socket) return;
    const onRecv = (m)=> setMessages((prev)=>[...prev, m]);
    const onTyping = ({ isTyping }) => setTyping(!!isTyping);
    socket.emit("join-room", { foodId: room });
    socket.on("receive-message", onRecv);
    socket.on("typing", onTyping);
    return ()=>{
      socket.emit("leave-room", { foodId: room });
      socket.off("receive-message", onRecv);
      socket.off("typing", onTyping);
    };
  },[socket, room]);

  useEffect(()=>{
    listRef.current?.scrollTo({ top: 999999, behavior: "smooth" });
  },[messages.length]);

  const send=()=>{
    if (!text.trim()) return;
    onSend?.(text, (ack)=>{
      if (ack?.ok) setMessages((p)=>[...p, ack.data]);
    });
    setText("");
  };

  const notifyTyping=(flag)=>{
    socket?.emit("typing", { foodId: room, isTyping: flag });
  };

  return (
    <div className="chat">
      <div className="chat-header">Live chat</div>
      <div className="chat-body" ref={listRef}>
        {messages.map(m=>(
          <Message key={m.id+m.createdAt} text={m.text} mine={m.senderId===userId} at={m.createdAt}/>
        ))}
        {typing && <div className="typing">Partner is typing…</div>}
      </div>
      <div className="chat-input">
        <input className="input" placeholder="Type a message" value={text}
          onChange={e=>setText(e.target.value)} onFocus={()=>notifyTyping(true)} onBlur={()=>notifyTyping(false)}
          onKeyDown={(e)=>{ if(e.key==="Enter") send(); }} />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}
