import { useState } from "react";
import { adminApi } from "../services/api";

export function useAdminAuth() {
  const [authenticated, setAuthenticated] = useState(adminApi.isAuthenticated());

  return {
    authenticated,
    markAuthenticated: () => setAuthenticated(true),
    logout: () => {
      adminApi.logout();
      setAuthenticated(false);
    },
  };
}
