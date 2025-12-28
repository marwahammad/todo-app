import React, { useState } from "react";
import moon from "../../assets/icon-moon.svg";
import sun from "../../assets/icon-sun.svg";
export default function Header() {
  const lightTheme = "linear-gradient(hsl(192, 100%, 67%) ,hsl(280, 87%, 65%)";
  const darkTheme = "linear-gradient( hsl(220, 98%, 61%),hsl(280, 87%, 65%))";
  let [icon, setIcon] = useState(sun);
  let [theme, setTheme] = useState(lightTheme);
  function changeIcon() {
    if (icon === sun) {
      setIcon(moon);
      setTheme(darkTheme);
    } else {
      setIcon(sun);
      setTheme(lightTheme);
    }
  }

  return (
    <div style={{ background: theme}} className="d-flex justify-content-center align-items-center w-100 gap-2 p-4">
      <h1 className="text-light">Todo App</h1>
      <img
        src={icon}
        alt=""
        srcset=""
        style={{ cursor: "pointer" }}
        onClick={changeIcon}
      />
    </div>
  );
}
