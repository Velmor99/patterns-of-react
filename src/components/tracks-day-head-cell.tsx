import styles from '../App.module.css';

export function TracksDayHeadCell({
  day,
  selectedMonth,
  selectedYear,
  currentDayRef,
  getWeekday,
}: {
  day: number;
  selectedMonth: number;
  selectedYear: number;
  currentDayRef: React.Ref<HTMLTableCellElement> | null;
  getWeekday: (day: number) => string;
}) {
  const isCurrentDay =
    new Date().getDate() === day &&
    new Date().getMonth() === selectedMonth &&
    new Date().getFullYear() === selectedYear;
  return (
    <th
      key={day}
      ref={isCurrentDay ? currentDayRef : null}
      className={isCurrentDay ? styles.currentDay : undefined}
    >
      <div className={styles.dayHeader}>
        <span>{day}</span>
        <span className={styles.weekday}>{getWeekday(day)}</span>
      </div>
    </th>
  );
}
