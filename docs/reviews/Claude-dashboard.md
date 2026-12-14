```typescript
function summarizeDays(rows: {day: string; event: string; total: number}[], days: number, today: string): string[] {
  if (!Number.isInteger(days) || days <= 0) {
    throw new RangeError('days must be a positive integer');
  }

  const todayDate = new Date(today);
  if (isNaN(todayDate.getTime())) {
    throw new RangeError('today must be a valid date string in YYYY-MM-DD format');
  }

  // Aggregate total per day, summing duplicates
  const dailyTotals = new Map<string, number>();
  for (const row of rows) {
    dailyTotals.set(row.day, (dailyTotals.get(row.day) || 0) + row.total);
  }

  // Generate exactly `days` UTC dates in ascending order, ending today (YYYY-MM-DD)
  const dates: string[] = [];
  const startDate = new Date(
    Date.UTC(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate() - days + 1)
  );
  for (let i = 0; i < days; i++) {
    const d = new Date(
      Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i)
    );
    dates.push(d.toISOString().split('T')[0]);
  }

  return dates;
}
```
