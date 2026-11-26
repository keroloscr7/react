import { useEffect, useState, useCallback } from "react";
import { api } from "./api";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    setLoading(true);
    api
      .get(url)
      .then((response) => setData(response.data))
      .catch((err) => setError(err.response?.data?.message || "Something went wrong"))
      .finally(() => setLoading(false));
  }, [url]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load, setData };
}