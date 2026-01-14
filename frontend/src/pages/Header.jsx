import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <div id="headerDiv">
      <div id="logo">CHATT APP</div>

      <div id="heroLink">
        <a href="/">Home</a>
        <a href="/login">login</a>
        <a href="/signup">signup</a>
        <a href="/hero">Hero</a>
      </div>
    </div>
  );
};

export default Header;
