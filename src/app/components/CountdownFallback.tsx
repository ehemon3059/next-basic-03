"use client";

import { useEffect, useState } from "react";

export default function CountdownFallback() {
  const [count, setCount] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => (prev > 1 ? prev - 1 : 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <div>Loading Product ... {count}</div>;
}
