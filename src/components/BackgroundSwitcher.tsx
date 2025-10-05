import { useEffect, useState } from "react";

type Props = {
  bgA: string;
  bgB: string;
  intervalMs?: number;
};

const BackgroundSwitcher = ({ bgA, bgB, intervalMs = 15000 }: Props) => {
  const [showA, setShowA] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setShowA((s) => !s), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return (
    <>
      <div
        aria-hidden
        className={`absolute inset-0 transition-opacity duration-1000 ${showA ? "opacity-100" : "opacity-0"}`}
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(7,10,20,0.75), rgba(2,6,23,0.6)), url(${bgA})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: 0,
        }}
      />

      <div
        aria-hidden
        className={`absolute inset-0 transition-opacity duration-1000 ${showA ? "opacity-0" : "opacity-100"}`}
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(7,10,20,0.75), rgba(2,6,23,0.6)), url(${bgB})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: 0,
        }}
      />
    </>
  );
};

export default BackgroundSwitcher;
