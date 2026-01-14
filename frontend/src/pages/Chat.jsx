import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "./Chat.css";

const socket = io("http://localhost:5000");

const Chat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  const sendMessage = () => {
    if (message.trim()) {
      socket.emit("sendMessage", {
        text: message,
        time: new Date().toLocaleTimeString(),
      });
      setMessage("");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2
        style={{
          marginLeft: 100,
        }}
      >
        💬 Chat
      </h2>

      <div
        style={{
          border: "1px solid #ccc",
          height: 300,
          width: 1300,
          marginLeft: "auto",
          marginRight: "auto",
          padding: 10,
          overflowY: "auto",
          borderRadius: "20px",
        }}
      >
        {messages.map((msg, i) => (
          <p key={i}>
            <strong>{msg.time}:</strong> {msg.text}
          </p>
        ))}
      </div>

      <div
        style={{
          marginLeft: 100,
          marginTop: 20,
        }}
      >
        <input
          id="inputDiv"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message..."
        />
        <button onClick={sendMessage} id="sendButton">
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
