import { business, weekHours, type DayHours } from "@/config/business";

function toMinutes(value: string): number {
  const [h, m] = value.split(":");
  return Number(h ?? 0) * 60 + Number(m ?? 0);
}

/** "14:00" -> "14h", "14:30" -> "14h30". */
export function formatHour(value: string): string {
  const [h, m] = value.split(":");
  return m && m !== "00" ? `${Number(h)}h${m}` : `${Number(h)}h`;
}

export function formatDayHours(day: DayHours): string {
  return day.open && day.close
    ? `${formatHour(day.open)} às ${formatHour(day.close)}`
    : "Fechado";
}

export interface OpenStatus {
  isOpen: boolean;
  /** 0 = domingo … 6 = sábado, no fuso da loja. */
  dayIndex: number;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Diz se a loja está aberta em um instante, considerando o fuso horário da loja. */
export function getOpenStatus(now: Date): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: business.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const dayIndex = Math.max(0, WEEKDAYS.indexOf(get("weekday")));
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const today = weekHours[dayIndex];
  const isOpen =
    !!today?.open &&
    !!today.close &&
    minutes >= toMinutes(today.open) &&
    minutes < toMinutes(today.close);
  return { isOpen, dayIndex };
}
