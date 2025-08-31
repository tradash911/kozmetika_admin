export function getLastDate(data) {
  if (data) {
    const dates = data?.data?.sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    )[0]?.date;

    return dates;
  }
}
