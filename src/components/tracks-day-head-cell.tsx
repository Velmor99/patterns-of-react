import styles from '../App.module.css';

export function TracksDayHeadCell({
  day,
  selectedMonth,
  selectedYear,
}: {
  day: number;
  selectedMonth: number;
  selectedYear: number;
}) {
    const date = new Date(selectedYear, selectedMonth, day);
    const weekday = date.toLocaleDateString("en-US", { weekday: "short" });

  const isCurrentDay =
    new Date().getDate() === day &&
    new Date().getMonth() === selectedMonth &&
    new Date().getFullYear() === selectedYear;
  return (
    <th
      key={day}
      className={isCurrentDay ? styles.currentDay : undefined}
    >
      <div className={styles.dayHeader}>
        <span>{day}</span>
        <span className={styles.weekday}>{weekday}</span>
      </div>
    </th>
  );
}
