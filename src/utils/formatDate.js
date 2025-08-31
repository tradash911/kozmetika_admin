export function formatDate(date) {
  if (date) {
    date = new Date(date);
    date.setDate(date.getDate() + 1);
    const short = date.toISOString().split("T")[0];
    return short;
  } else {
    date = new Date();
    date.setDate(date.getDate());
    const short = date.toISOString().split("T")[0];
    return short;
  }
}
