import { useContext, useState } from "react";
import {
  EditingTaskContext,
  ShowModalContext,
  TasksContext,
} from "../context/index.js";

export default function TaskModal() {
  const { dispatch } = useContext(TasksContext);
  const { setShowModal } = useContext(ShowModalContext);
  const { editingTask } = useContext(EditingTaskContext);
  const [worning, setWorning] = useState({
    task: "",
    date: "",
  });

  const [task, setTask] = useState(editingTask);

  function handleChangeInput(name, value) {
    setTask({ ...task, [name]: value });
  }

  return (
    <div className="w-full h-full  px-4 py-10 sm:py-12 fixed top-0 left-0 bg-[#00000099] z-999">
      <div className=" h-full flex items-center justify-center">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8 w-[600px]">
          <form className="space-y-8">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700"
                >
                  Task Title
                </label>
                <p>{worning.task}</p>
                <input
                  type="text"
                  id="title"
                  name="task"
                  placeholder="e.g. Wireframes"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none"
                  required
                  value={task.task}
                  onChange={(e) => {
                    const { name, value } = e.target;
                    handleChangeInput(name, value);
                    setWorning((prev) => {
                      if (!value) {
                        return {
                          ...prev,
                          [name]: `Set a ${name}`,
                        };
                      }
                      return { ...prev, [name]: "" };
                    });
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700"
                >
                  Task Subtitle / Description
                </label>
                <input
                  id="description"
                  name="description"
                  placeholder="Add context or acceptance criteria"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none"
                  value={task.description}
                  onChange={(e) =>
                    handleChangeInput(e.target.name, e.target.value)
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label
                  htmlFor="tag"
                  className="block text-sm font-medium text-gray-700"
                >
                  Tag
                </label>
                <select
                  id="tag"
                  name="tag"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                  required
                  value={task.tag}
                  onChange={(e) =>
                    handleChangeInput(e.target.name, e.target.value)
                  }
                >
                  <option value="design">Design</option>
                  <option value="operations">Operations</option>
                  <option value="marketing">Marketing</option>
                  <option value="creative">Creative</option>
                  <option value="development">Development</option>
                  <option value="backend">Backend</option>
                  <option value="setup">Setup</option>
                  <option value="infrastructure">Infrastructure</option>
                  <option value="documentation">Documentation</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="date"
                  className="block text-sm font-medium text-gray-700"
                >
                  Due Date
                </label>
                <p>{worning.date}</p>
                <input
                  type="date"
                  id="date"
                  name="date"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                  required
                  value={task.date}
                  onChange={(e) => {
                    const { name, value } = e.target;
                    handleChangeInput(name, value);
                    setWorning((prev) => {
                      if (!value) {
                        return {
                          ...prev,
                          [name]: `Set a ${name}`,
                        };
                      }
                      return { ...prev, [name]: "" };
                    });
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-gray-700"
                >
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                  required
                  value={task.status}
                  onChange={(e) =>
                    handleChangeInput(e.target.name, e.target.value)
                  }
                >
                  <option value="to-do">To-do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">completed</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <a
                href="./index.html"
                className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal(false);
                }}
              >
                Cancel
              </a>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
                onClick={(e) => {
                  e.preventDefault();

                  if (!task.task) {
                    setWorning((prev) => ({
                      ...prev,
                      task: `Set a task`,
                    }));
                  }
                  if (!task.date) {
                    setWorning((prev) => ({
                      ...prev,
                      date: `Set a date`,
                    }));
                  }

                  if (task.task && task.date) {
                    if (task.edited) {
                      dispatch({
                        type: "EDITED",
                        payload: task,
                      });
                    } else {
                      dispatch({
                        type: "ADDED_TASK",
                        payload: task,
                      });
                    }

                    setTask({
                      id: null,
                      task: "",
                      description: "",
                      tag: "",
                      date: "",
                      status: "",
                      edited: false,
                    });
                    setShowModal(false);
                  }
                }}
              >
                Add Task
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
