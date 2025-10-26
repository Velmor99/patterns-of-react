import type { Track } from '../App';
import styles from '../App.module.css';

export function TracksCell({
  handleCellClick,
  getDayTracks,
  day,
  task,
  tracks,
}: {
  handleCellClick: (day: number, task: string) => void;
  getDayTracks: (day: number, task: string) => Track[];
  day: number;
  task: string;
  tracks: React.ReactNode;
}) {
  return (
    <td
      key={`${day}-${task}`}
      className={styles.cell}
      onClick={() => handleCellClick(day, task)}
    >
      {(() => {
        const dayTracks = getDayTracks(day, task);
        if (dayTracks.length === 0) {
          return <div className={styles.emptyCell}>-</div>;
        }
        return <div className={styles.trackList}>{tracks}</div>;
      })()}
    </td>
  );
}
