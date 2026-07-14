import { useState, useEffect } from "react";
import type { User, ApiResponse } from "@myapp/types";
import { config } from "@myapp/config";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${config.apiUrl}/api/users`)
      .then((res) => res.json() as Promise<ApiResponse<User[]>>)
      .then((res) => { setUsers(res.data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  return { users, loading, error };
}
