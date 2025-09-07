import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!url) return; // Do nothing if no URL is provided

    const controller = new AbortController();
    const signal = controller.signal;

    setLoading(true);
    setError("");
    setData(null);

    fetch(url, { signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Error: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message || "Network error");
        }
      })
      .finally(() => setLoading(false));

    // Cleanup: cancel fetch if URL changes or component unmounts
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
