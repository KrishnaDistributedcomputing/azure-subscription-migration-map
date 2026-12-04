"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import type { StoreCategory } from "@/lib/social-stores";

export function useStoreState<T>(category: StoreCategory, create: (category: StoreCategory) => T): [T, Dispatch<SetStateAction<T>>] {
  const [values, setValues] = useState<Record<StoreCategory, T>>(() => ({
    food: create("food"), fashion: create("fashion"), beauty: create("beauty"),
    crafts: create("crafts"), digital: create("digital"), services: create("services")
  }));
  function update(next: SetStateAction<T>) {
    setValues(previous => ({
      ...previous,
      [category]: typeof next === "function" ? (next as (value: T) => T)(previous[category]) : next
    }));
  }
  return [values[category], update];
}
