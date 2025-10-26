export function TracksSummaryRow({
  getVisibleDays,
  getDayTotal,
  getMonthTotal,
}: {
  getVisibleDays: () => number[];
  getDayTotal: (day: number) => number;
  getMonthTotal: () => number;
}) {
  return (
    <tr>
      <td>Total</td>
      {getVisibleDays().map((day) => (
        <td key={`total-${day}`}>{getDayTotal(day)}</td>
      ))}
      <td>{getMonthTotal()}</td>
    </tr>
  );
}
