import { useEffect, useState } from "react";
import { parseDuration } from "@/lib/format";
import { readJson, writeJson } from "@/lib/storage";

const STORAGE_KEY = "amakha:oferta-termina-em:v2";
const DAY = 86_400_000;
const HOUR = 3_600_000;
const MINUTE = 60_000;

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function splitTime(remainingMs: number): TimeLeft {
  const remaining = Math.max(0, remainingMs);
  return {
    days: Math.floor(remaining / DAY),
    hours: Math.floor((remaining % DAY) / HOUR),
    minutes: Math.floor((remaining % HOUR) / MINUTE),
    seconds: Math.floor((remaining % MINUTE) / 1000),
  };
}

/** O prazo é definido na primeira visita e guardado, para a contagem continuar ao recarregar. */
function getDeadline(duration: string): number {
  const saved = readJson<number>(STORAGE_KEY, 0);
  if (saved > Date.now()) return saved;
  const deadline = Date.now() + parseDuration(duration);
  writeJson(STORAGE_KEY, deadline);
  return deadline;
}

export function useCountdown(duration: string): TimeLeft {
  const [deadline] = useState(() => getDeadline(duration));
  const [timeLeft, setTimeLeft] = useState(() => splitTime(deadline - Date.now()));

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = deadline - Date.now();
      setTimeLeft(splitTime(remaining));
      if (remaining <= 0) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  return timeLeft;
}
