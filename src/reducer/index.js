const initialState = [
  {
    id: 1,
    task: "Write 5 sentences",
    description: "To make us know you can write",
    tag: "sentence",
    date: "04-14-2026",
    status: "to-do",
  },
  {
    id: 2,
    task: "Write a Poem",
    description: "To make us know you can write",
    tag: "sentence",
    date: "04-17-2026",
    status: "to-do",
  },
  {
    id: 3,
    task: "Write 10 sentences",
    description: "To make us know you can write",
    tag: "sentence",
    date: "04-14-2026",
    status: "in-progress",
  },
  {
    id: 4,
    task: "Write a story",
    description: "To make us know you can write",
    tag: "sentence",
    date: "04-14-2026",
    status: "completed",
  },
];

const TasksReducer = function (tasks, action) {
  switch (action.type) {
    case "ADDED_TASK": {
      return [...tasks, action.payload];
    }

    case "DELETED_TASK": {
      return tasks.filter((task) => task.id !== action.payload);
    }

    case "EDITED": {
      const edited = tasks.map((task) => {
        if (task.id === action.payload.id) {
          return action.payload;
        } else {
          return task;
        }
      });

      return [...edited];
    }

    case "IN_PROGRESS": {
      return tasks.map((task) => {
        if (task.id === action.payload) {
          return {
            ...task,
            status: "in-progress",
          };
        } else {
          return task;
        }
      });
    }
    case "COMPLITED": {
      return tasks.map((task) => {
        if (task.id === action.payload) {
          return {
            ...task,
            status: "completed",
          };
        } else {
          return task;
        }
      });
    }

    case "SORT_BY_DATE": {
      return [...tasks].sort((a, b) => {
        const [am, ad, ay] = a.date.split("-");
        const [bm, bd, by] = b.date.split("-");

        const dateA = new Date(ay, am - 1, ad);
        const dateB = new Date(by, bm - 1, bd);

        return dateB - dateA;
      });
    }

    default:
      return tasks;
  }
};

export { initialState, TasksReducer };
