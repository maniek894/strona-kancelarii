const months = [
  "stycznia",
  "lutego",
  "marca",
  "kwietnia",
  "maja",
  "czerwca",
  "lipca",
  "sierpnia",
  "września",
  "października",
  "listopada",
  "grudnia",
];

export function formatDate(isoDate: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;

  const monthIndex = Number(match[2]) - 1;
  const month = months[monthIndex];
  if (!month) return isoDate;

  return `${Number(match[3])} ${month} ${match[1]}`;
}
