"use client";

import { useEffect, useState } from "react";

export default function CountdownFallback2() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => (prev > 1 ? prev - 1 : 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <div>Loading Product Reviews... {count}</div>;
}
