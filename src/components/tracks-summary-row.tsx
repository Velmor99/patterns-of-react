export function TracksSummaryRow({
  visibleDays,
  getDayTotal,
  getMonthTotal,
}: {
  visibleDays: number[];
  getDayTotal: (day: number) => number;
  getMonthTotal: () => number;
}) {
  return (
    <tr>
      <td>Total</td>
      {visibleDays.map((day) => (
        <td key={`total-${day}`}>{getDayTotal(day)}</td>
      ))}
      <td>{getMonthTotal()}</td>
    </tr>
  );
}
