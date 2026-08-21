import { useState, useEffect } from 'react';

/**
 * Custom React Hook for fetching API data with loading and error states.
 * @param {Function} fetchFunction - The async API function to call.
 * @param {Array} dependencies - Dependency array to trigger refetch.
 */
export function useApiData(fetchFunction, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetchFunction()
      .then(res => {
        if (isMounted) {
          setData(res);
          setLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          setError(err.message || 'An error occurred while fetching data');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, dependencies);

  return { data, loading, error, refetch: fetchFunction };
}
