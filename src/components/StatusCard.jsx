import { useContext, useState } from "react";
import { TasksContext } from "../context";
import FilterArea from "./FilterArea";
import Task from "./Task";

export default function StatusCard() {
  const { tasks } = useContext(TasksContext);

  const columns = ["to-do", "in-progress", "completed"];

  const [sortConfig, setSortConfig] = useState({
    "to-do": "asc",
    "in-progress": "asc",
    completed: "asc",
  });

  const handleSort = (status, sort) => {
    setSortConfig((prev) => ({
      ...prev,
      [status]: (prev[status] = sort),
    }));
  };

  const groupOfTasks = tasks.reduce((acc, task) => {
    if (!acc[task.status]) acc[task.status] = [];
    acc[task.status].push(task);
    return acc;
  }, {});

  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 min-h-0">
      <div className="flex flex-col gap-6 xl:flex-row h-full">
        {columns.map((status) => (
          <div key={status} className="flex-1 flex flex-col min-w-0 w-full ">
            <div className="flex items-center gap-3 mb-6">
              <FilterArea
                status={status}
                taskNumber={groupOfTasks[status]?.length || 0}
                onSort={handleSort}
              />
            </div>

            <div className="space-y-4 flex-1 overflow-visible lg:overflow-y-auto">
              {groupOfTasks[status]
                ?.slice()
                .sort((a, b) => {
                  const [am, ad, ay] = a.date.split("-");
                  const [bm, bd, by] = b.date.split("-");

                  const dateA = new Date(ay, am - 1, ad);
                  const dateB = new Date(by, bm - 1, bd);

                  return sortConfig[status] === "asc"
                    ? dateA - dateB
                    : dateB - dateA;
                })
                .map((task) => (
                  <Task key={task.id} task={task} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
