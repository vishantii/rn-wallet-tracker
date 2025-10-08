import { apiRequest } from "./apiRequest";

export interface User {
  id: number;
  name: string;
  email?: string;
}

export const UserService = {
  getAll: () => apiRequest<User[]>("get", "/users"),
  getById: (id: number) => apiRequest<User>("get", `/users/${id}`),
  create: (data: Omit<User, "id">) => apiRequest<User>("post", "/users", data),
  update: (id: number, data: Partial<User>) =>
    apiRequest<User>("put", `/users/${id}`, data),
  remove: (id: number) => apiRequest<void>("delete", `/users/${id}`),
};
