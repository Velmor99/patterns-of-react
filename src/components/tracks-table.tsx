import styles from '../App.module.css';

export function TracksTable({
  days,
  children,
}: {
  days: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.tableContainer}>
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
