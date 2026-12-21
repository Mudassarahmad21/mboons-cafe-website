export function getLahoreOpenStatus(
  openHour24 = 11,
  closeHour24 = 2,
  now: Date = new Date(),
): { isOpen: boolean; label: string; detail: string } {
  // Compute current hour in Asia/Karachi (PKT, UTC+5)
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const hourPart = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minutePart = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const currentHour = hourPart === 24 ? 0 : hourPart;

  // Handles overnight schedule (e.g., 11:00 AM -> 2:00 AM next day)
  const isOpen =
    openHour24 > closeHour24
      ? currentHour >= openHour24 || currentHour < closeHour24
      : currentHour >= openHour24 && currentHour < closeHour24;

  const formattedTime = `${String(currentHour).padStart(2, "0")}:${String(minutePart).padStart(2, "0")} PKT`;

  return {
    isOpen,
    label: isOpen ? "Open Now" : "Opens at 11:00 AM",
    detail: isOpen
      ? `Serving until 2:00 AM · Lahore (${formattedTime})`
      : `Daily 11:00 AM–2:00 AM · Lahore (${formattedTime})`,
  };
}
