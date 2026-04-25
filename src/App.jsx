import { useReducer, useState } from "react";
import Kanban from "./Kanban";
import {
  EditingTaskContext,
  ShowModalContext,
  TasksContext,
  UserContext,
} from "./context/index.js";
import { initialState, TasksReducer } from "./reducer/index.js";

export default function App() {
  const [tasks, dispatch] = useReducer(TasksReducer, initialState);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  return (
    <UserContext.Provider
      value={{
        id: 1,
        username: "Shahadat",
        email: "shahadat@gmail.com",
        tasks: [],
      }}
    >
      <TasksContext.Provider value={{ tasks, dispatch }}>
        <ShowModalContext.Provider value={{ showModal, setShowModal }}>
          <EditingTaskContext.Provider value={{ editingTask, setEditingTask }}>
            <Kanban />
          </EditingTaskContext.Provider>
        </ShowModalContext.Provider>
      </TasksContext.Provider>
    </UserContext.Provider>
  );
}
