import { HealthCheck, PrivateData } from "./contract/check";
import { TodoCreate, TodoDelete, TodoList, TodoToggle } from "./contract/todo";

export const contract = {
  healthCheck: HealthCheck,
  privateData: PrivateData,
  todo: {
    getAll: TodoList,
    create: TodoCreate,
    toggle: TodoToggle,
    delete: TodoDelete,
  },
};

export type Contract = typeof contract;
