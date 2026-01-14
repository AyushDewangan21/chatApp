import { useEffect, useState } from "react";
import "./Hero.css";

const Hero = () => {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/auth/hero", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => setMsg(data.message))
      .catch(() => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      });
  }, []);

  return (
    <div id="hero1">
      <h1>{msg}</h1>
      <h3>Welcome To Chatt</h3>
      <h2>
        <a href="/chat">Join Chatt Room</a>
      </h2>
    </div>
  );
};

export default Hero;
