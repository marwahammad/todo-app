import React from "react";
import cross from "../../assets/icon-cross.svg";
export default function TaskItem({ text, deleteTask }) {
  return (
    <div className="task d-flex justify-content-center align-items-center gap-3">
      <h4>{text}</h4>
      <div>
         <img 
        src={cross} 
        alt="delete" 
        onClick={deleteTask}
        style={{ cursor: "pointer" }} 
      />
      </div>
    </div>
  );
}
