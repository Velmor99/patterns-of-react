import styles from '../App.module.css';
import type { Track } from '../App';

export function TracksActions({
  handleUpdateTrack,
  handleDeleteTrack,
  track,
}: {
  track: Track;
  handleDeleteTrack: (e: React.MouseEvent, trackId: string) => void;
  handleUpdateTrack: (e: React.MouseEvent, track: Track) => void;
}) {
  return (
    <>
      <button
        className={styles.actionButton}
        onClick={(e) => handleUpdateTrack(e, track)}
        title="Edit"
      >
        ✎
      </button>
      <button
        className={`${styles.actionButton} ${styles.deleteButton}`}
        onClick={(e) => handleDeleteTrack(e, track.id)}
        title="Delete"
      >
        ×
      </button>
    </>
  );
}
