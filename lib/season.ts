// Christmas season window: Nov 15 – Jan 6 (inclusive). Animations turn off on their own outside it.
export function isChristmasSeason(d: Date = new Date()): boolean {
  const m = d.getMonth(); // 0 = Jan
  const day = d.getDate();
  return (m === 10 && day >= 15) || m === 11 || (m === 0 && day <= 6);
}
