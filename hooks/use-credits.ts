"use client";

import { useCallback, useEffect, useState } from "react";

export function useCredits() {
  const [credits, setCredits] = useState<number | null>(null);
  const [freeLeadsRemaining, setFreeLeadsRemaining] = useState<number | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/user/credits");
      if (res.ok) {
        const data = await res.json();
        setCredits(data.credits);
        setFreeLeadsRemaining(data.freeLeadsRemaining);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { credits, freeLeadsRemaining, loading, refresh };
}
