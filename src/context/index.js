import { createContext } from "react";

const UserContext = createContext(null);
const TasksContext = createContext(null);
const ShowModalContext = createContext(false);
const EditingTaskContext = createContext(null);

export { EditingTaskContext, ShowModalContext, TasksContext, UserContext };
