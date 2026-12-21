"use client";

import { useEffect, useState } from "react";
import { PROJECTS } from "./projects";

export const orderLabels = {
  newest: "newest first",
  oldest: "oldest first",
  az: "name A–Z",
  za: "name Z–A",
};

type Order = keyof typeof orderLabels;
const storageKey = "projects-order";

function isOrder(value: string | null): value is Order {
  return value !== null && Object.hasOwn(orderLabels, value);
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

  const projects = [...PROJECTS].sort((a, b) => {
    switch (order) {
      case "newest": return b.addedOn.localeCompare(a.addedOn);
      case "oldest": return a.addedOn.localeCompare(b.addedOn);
      case "az": return a.name.localeCompare(b.name, "en");
      case "za": return b.name.localeCompare(a.name, "en");
    }
  });

  return { projects, order, changeOrder };
}
