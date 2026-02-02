import React from "react";
import Counter from "./Components/Counter";
import TodoList from "./Components/ToDoList";
import UserData from "./Components/UserData";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>My React App</h1>
      <Counter />
      <TodoList />
      <UserData />
    </div>
  );
}

export default App;
