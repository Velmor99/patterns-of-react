import styles from '../App.module.css';
import type { Track } from '../hooks/use-tracks';

export function TracksActions({
  onUpdateTrack,
  onDeleteTrack,
  track,
}: {
  track: Track;
  onDeleteTrack: (trackId: string) => void;
  onUpdateTrack: (track: Track) => void;
}) {
  return (
    <>
      <button
        className={styles.actionButton}
        onClick={(e) => {
          e.stopPropagation()
          onUpdateTrack(track)
        }}
        title="Edit"
      >
        ✎
      </button>
      <button
        className={`${styles.actionButton} ${styles.deleteButton}`}
        onClick={(e) => {
          e.stopPropagation()
          onDeleteTrack(track?.id ?? "")
        }}
        title="Delete"
      >
        ×
      </button>
    </>
  );
}
