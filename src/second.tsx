import React from "react";
import ReactDOM from "react-dom/client";
import Tasks from "./Tasks";

ReactDOM.createRoot(document.getElementById("tasksroot") as HTMLElement).render(
  <React.StrictMode>
    <Tasks />
  </React.StrictMode>,
);
