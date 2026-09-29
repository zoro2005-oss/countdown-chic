import { useEffect, useState } from "react";

export type Countdown = { days: number; hours: number; minutes: number; seconds: number; label: string };

function nextNewYear() {
  const now = new Date();
  return new Date(now.getFullYear(), 11, 31, 24, 0, 0);
}

function calculate(): Countdown {
  const target = nextNewYear();
  const remaining = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
    label: `31 décembre ${target.getFullYear() - 1}`,
  };
}

export function useCountdown() {
  const [countdown, setCountdown] = useState<Countdown>({ days: 0, hours: 0, minutes: 0, seconds: 0, label: "31 décembre" });
  useEffect(() => {
    setCountdown(calculate());
    const timer = window.setInterval(() => setCountdown(calculate()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return countdown;
}