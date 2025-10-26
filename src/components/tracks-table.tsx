import styles from '../App.module.css';

export function TracksTable({
  days,
  children,
  tableContainerRef,
}: {
  days: React.ReactNode;
  children: React.ReactNode;
  tableContainerRef: React.Ref<HTMLDivElement>;
}) {
  return (
    <div className={styles.tableContainer} ref={tableContainerRef}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Task</th>
            {days}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
