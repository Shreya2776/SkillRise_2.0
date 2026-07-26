import { useState, useEffect } from "react";
import { getAdminStats } from "../../services/adminApi";

export function useAdminStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetch = async () => {
    try {
      const res = await getAdminStats();
      if (res.success) {
        setStats(res.data);
        setLastUpdated(new Date(res.data.lastUpdated));
      }
    } catch (e) {
      console.error("Admin stats fetch failed:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
    const interval = setInterval(fetch, 30000);
    return () => clearInterval(interval);
  }, []);

  return { stats, loading, lastUpdated, refetch: fetch };
}
