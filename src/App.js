import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "./features/taskSlice";

function App() {
  const [task, setTask] = useState("");

  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks.taskList);

  const handleAddTask = () => {
    if (task.trim() === "") {
      return;
    }

    dispatch(addTask(task));

    setTask("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(to right, rgb(0, 0, 0), rgb(0, 2, 134))",
        fontFamily: "Arial",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          width: "400px",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#333",
          }}
        >
          ✨ Daily Task Manager
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="Want something on this list?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddTask();
              }
            }}
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "15px",
            }}
          />

          <button
            onClick={handleAddTask}
            style={{
              padding: "12px 18px",
              border: "none",
              borderRadius: "10px",
              background: "#4A90E2",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            Add
          </button>
        </div>

        <div style={{ marginTop: "25px" }}>
          {tasks.length === 0 ? (
            <p
              style={{
                textAlign: "center",
                color: "#777",
              }}
            >
              No tasks yet 🚀
            </p>
          ) : (
            tasks.map((item, index) => (
              <div
                key={index}
                style={{
                  background: "#f4f6f8",
                  padding: "12px",
                  borderRadius: "10px",
                  marginBottom: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <span style={{ fontSize: "18px" }}>📌</span>

                <span
                  style={{
                    color: "#333",
                    fontSize: "15px",
                  }}
                >
                  {item}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;