import React, { useState,useEffect } from "react";
import TaskItem from "../taskItem/TaskItem";

export default function InputTask() {
  let [text, setText] = useState("");
let [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(saved);
  }, []);

  function handelKeyDown(e) {
    if (e.key === "Enter" && text.trim() !== "") {
      const newTasks = [...tasks, text];

      // نحفظ في localStorage
      localStorage.setItem("tasks", JSON.stringify(newTasks));

      // نحفظ في الـ state عشان React يعرض TaskItem
      setTasks(newTasks);

      // نفرغ الـ input
      setText("");
    }
  }
   function deleteTask(index) {
    const newTasks = tasks.filter((task, i) => i !== index);
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  }
  return (
    <div>
      <input type="text"value={text} className="w-100" onChange={e=>setText(e.target.value)}  onKeyDown={handelKeyDown} placeholder="type your task"/>
   <div className="tasks-container">
        {tasks.map((task, index) => (
          <TaskItem key={index} text={task}  deleteTask={() => deleteTask(index)} 
/>
        ))}
      </div>

   
    </div>

  );
}
