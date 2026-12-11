import { adminApi } from "./api";

export const adminDashboardApi = {
  loadDashboard: () => adminApi.dashboard(),
};
