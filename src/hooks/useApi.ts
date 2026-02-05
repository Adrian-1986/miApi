import { useState, useEffect } from 'react';
import type { Character, Spell } from '../types';

interface LoadingState<T> {
  data: T[] | null;
  loading: boolean;
  error: string | null;
}

/**
 * Custom hook para consumir datos de la API
 */
export function useApiData<T>(
  fetchFunction: () => Promise<T[]>,
  dependencies: unknown[] = []
): LoadingState<T> {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchFunction();
        setData(result);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error al cargar datos';
        setError(errorMessage);
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, dependencies);

  return { data, loading, error };
}

/**
 * Custom hook para obtener personajes
 */
export function useCharacters() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const { default: api } = await import('../api/harryPotterApi');
        const data = await api.getAllCharacters();
        setCharacters(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  return { characters, loading, error };
}

/**
 * Custom hook para obtener hechizos
 */
export function useSpells() {
  const [spells, setSpells] = useState<Spell[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSpells = async () => {
      try {
        const { default: api } = await import('../api/harryPotterApi');
        const data = await api.getSpells();
        setSpells(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    fetchSpells();
  }, []);

  return { spells, loading, error };
}
