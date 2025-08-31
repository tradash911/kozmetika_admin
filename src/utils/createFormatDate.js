/* export function createFormatDate(count, startDate) {
  const date = new Date("2023-01-01");

  const formatter = new Intl.DateTimeFormat("hu-HU", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const days = [formatter.format(date)];

  for (let i = 1; i < count; i++) {
    const newDate = new Date();
    newDate.setDate(date.getDate() + i);
    days.push(formatter.format(newDate));
  }
  return days;
}
 */
export function createFormatDate(count, startDate, dateIso) {
  const date = new Date(startDate); // pl. "2023-01-01"

  const formatter = new Intl.DateTimeFormat("hu-HU", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const days = [];
  dateIso = [];
  for (let i = 0; i < count; i++) {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() + i);
    days.push(formatter.format(newDate));
    dateIso.push(newDate.toISOString());
  }

  return [days, dateIso];
}
