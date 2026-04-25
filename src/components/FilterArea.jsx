import { useContext, useState } from "react";
import { TasksContext } from "../context";

export default function FilterArea({ status, taskNumber, onSort }) {
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const { tasks } = useContext(TasksContext);
  const [sortText, setSortText] = useState("Sort");

  const tags = tasks.map((task) => task.tag);
  const uniqueTags = [...new Set(tags)];

  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-semibold text-gray-900">{status}</h2>
        <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
          {taskNumber}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative">
          <button
            type="button"
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none"
            data-menu-toggle="todo-filter-menu"
            onClick={() => setShowFilter((prev) => !prev)}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414V19a1 1 0 01-.553.894l-2 1A1 1 0 0110 20v-6.293L3.293 7.293A1 1 0 013 6.586V4z"
              ></path>
            </svg>
            Filter
          </button>
          <div
            className={`${showFilter ? "block" : "hidden"} absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2  z-40`}
            id="todo-filter-menu"
            data-menu
          >
            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Filter by tag
            </p>
            {uniqueTags.map((tag) => (
              <button
                type="button"
                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                key={tag}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none"
            data-menu-toggle="todo-sort-menu"
            onClick={() => setShowSort((prev) => !prev)}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M8 12h12M12 18h8"
              ></path>
            </svg>
            {sortText}
          </button>
          <div
            className={`${showSort ? "block" : "hidden"} absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2 z-40`}
            id="todo-sort-menu"
            data-menu
          >
            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Sort by date
            </p>
            <button
              type="button"
              className="w-full text-left px-4 py-2 hover:bg-gray-50"
              onClick={() => {
                onSort(status, "desc");
                setShowSort(false);
                setSortText("Sorted by Newest");
              }}
            >
              Newest first
            </button>
            <button
              type="button"
              className="w-full text-left px-4 py-2 hover:bg-gray-50"
              onClick={() => {
                onSort(status, "asc");
                setShowSort(false);
                setSortText("Sorted by Oldest");
              }}
            >
              Oldest first
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
