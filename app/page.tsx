"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/pagina/Loader";
import Portfolio from "@/components/pagina/Portfolio";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("pg-lock", loading);
    return () => document.documentElement.classList.remove("pg-lock");
  }, [loading]);

  return (
    <>
      <Portfolio ready={ready} />
      {loading && <Loader onLeave={() => setReady(true)} onDone={() => setLoading(false)} />}
    </>
  );
}
