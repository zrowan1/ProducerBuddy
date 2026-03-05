"use client";

import { useState, useEffect, useCallback } from "react";
import type { FavouriteItem, FavouriteType } from "@/data/types";

const STORAGE_KEY = "producerbuddy_favourites";

function loadFromStorage(): FavouriteItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as FavouriteItem[]) : [];
  } catch {
    return [];
  }
}

function saveToStorage(items: FavouriteItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage unavailable
  }
}

export function useFavourites() {
  const [favourites, setFavourites] = useState<FavouriteItem[]>([]);

  useEffect(() => {
    setFavourites(loadFromStorage());
  }, []);

  const addFavourite = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (id: string, type: FavouriteType, data: any) => {
      setFavourites((prev) => {
        if (prev.some((f) => f.id === id && f.type === type)) return prev;
        const next: FavouriteItem[] = [
          ...prev,
          { id, type, data, savedAt: Date.now() },
        ];
        saveToStorage(next);
        return next;
      });
    },
    []
  );

  const removeFavourite = useCallback((id: string, type: FavouriteType) => {
    setFavourites((prev) => {
      const next = prev.filter((f) => !(f.id === id && f.type === type));
      saveToStorage(next);
      return next;
    });
  }, []);

  const isFavourite = useCallback(
    (id: string, type: FavouriteType) =>
      favourites.some((f) => f.id === id && f.type === type),
    [favourites]
  );

  const toggleFavourite = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (id: string, type: FavouriteType, data: any) => {
      if (favourites.some((f) => f.id === id && f.type === type)) {
        removeFavourite(id, type);
      } else {
        addFavourite(id, type, data);
      }
    },
    [favourites, addFavourite, removeFavourite]
  );

  return { favourites, addFavourite, removeFavourite, isFavourite, toggleFavourite };
}
