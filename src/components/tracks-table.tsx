import React, { useEffect, useRef, useState } from 'react';
import styles from '../App.module.css';

export function TracksTable({
  renderDays,
  renderTasks,
  tasks,
  summary
}: {
  renderDays: (ref: React.Ref<HTMLTableCellElement>) => React.ReactNode;
  renderTasks: (task: string) => React.ReactNode;
  tasks: string[]
  summary: React.ReactNode
}) {

  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prevCounter) => prevCounter + 1);
    }, 1000)
    return () => clearInterval(interval)
  })

  const tableContainerRef = useRef<HTMLDivElement>(null);
  const currentDayRef = useRef<HTMLTableCellElement>(null);
  useEffect(() => {
    if (
      currentDayRef.current &&
      tableContainerRef.current
    ) {
      const container = tableContainerRef.current;
      const cell = currentDayRef.current;
      const containerWidth = container.offsetWidth;
      const cellLeft = cell.offsetLeft;
      const cellWidth = cell.offsetWidth;

      // Center the current day in the container
      container.scrollLeft = cellLeft - containerWidth / 2 + cellWidth / 2;
    }
  }, []);
  
  return (
    <div className={styles.tableContainer} ref={tableContainerRef}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Task</th>
            {renderDays(currentDayRef)}
            <th>Total</th>
          </tr>
        </thead>
        {/*Просто наглядный пример управления отрисовкой компонента про который мы даже не знаем */}
        {/* <tbody>{tasks.slice(Math.min(tasks.length, counter)).map(task => (renderTasks(task)))} */}
        <tbody>
        {tasks.map(task => renderTasks(task))}
        {summary}
        </tbody>
      </table>
    </div>
  );
}
