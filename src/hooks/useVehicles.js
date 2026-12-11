import { useCallback, useEffect, useRef, useState } from 'react';
import { addVehicle, fetchVehicles, removeVehicle } from '../services/detranApi';

export default function useVehicles(owner) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const controllerRef = useRef(null);
  const dataRef = useRef(data);
  dataRef.current = data;

  const load = useCallback(
    async ({ isRefresh = false } = {}) => {
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);
      try {
        const vehicles = await fetchVehicles(owner, { signal: controller.signal });
        if (!controller.signal.aborted) setData(vehicles);
      } catch (err) {
        if (!controller.signal.aborted) setError(err);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [owner],
  );

  useEffect(() => {
    load();
    return () => controllerRef.current?.abort();
  }, [load]);

  const refresh = useCallback(() => load({ isRefresh: true }), [load]);
  const retry = useCallback(() => load(), [load]);

  // Atualização otimista: remove da lista e restaura na posição original se a API falhar.
  const remove = useCallback(async (id) => {
    const index = dataRef.current.findIndex((v) => v.id === id);
    const removed = dataRef.current[index];
    setData((list) => list.filter((v) => v.id !== id));
    try {
      await removeVehicle(id);
    } catch (err) {
      if (removed) {
        setData((list) => {
          if (list.some((v) => v.id === id)) return list;
          const next = [...list];
          next.splice(Math.min(index, next.length), 0, removed);
          return next;
        });
      }
      throw err;
    }
  }, []);

  const add = useCallback(
    async (plate, renavam) => {
      const vehicle = await addVehicle(plate, renavam, { owner });
      if (vehicle?.id) setData((list) => [...list, vehicle]);
      else await load({ isRefresh: true });
      return vehicle;
    },
    [owner, load],
  );

  return { data, loading, refreshing, error, refresh, retry, add, remove };
}
