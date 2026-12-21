"use client";

import { useEffect, useState } from "react";
import { PROJECTS, type ProjectItem } from "./projects";

export const orderLabels = {
  newest: "newest first",
  oldest: "oldest first",
  az: "name A–Z",
  za: "name Z–A",
};

export type Order = keyof typeof orderLabels;
const storageKey = "projects-order";

function isOrder(value: string | null): value is Order {
  return value !== null && Object.hasOwn(orderLabels, value);
}

export function sortProjects(items: readonly ProjectItem[], order: Order): ProjectItem[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      switch (order) {
        case "newest":
          return b.item.addedOn.localeCompare(a.item.addedOn) || a.index - b.index;
        case "oldest":
          return a.item.addedOn.localeCompare(b.item.addedOn) || b.index - a.index;
        case "az":
          return a.item.name.localeCompare(b.item.name, "en") || a.index - b.index;
        case "za":
          return b.item.name.localeCompare(a.item.name, "en") || b.index - a.index;
      }
    })
    .map(({ item }) => item);
}

export function useProjectOrder() {
  const [order, setOrder] = useState<Order>("newest");

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (isOrder(saved)) setOrder(saved);
    } catch {
      // Sorting also works when browser storage is disabled.
    }
  }, []);

  function changeOrder(value: string) {
    if (!isOrder(value)) return;
    setOrder(value);
    try {
      sessionStorage.removeItem("projects-last-viewed");
      sessionStorage.setItem(storageKey, value);
    } catch {
      // Keep the current page's selection in memory.
    }
  }

  const projects = sortProjects(PROJECTS, order);

  return { projects, order, changeOrder };
}
