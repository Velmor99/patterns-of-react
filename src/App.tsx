import styles from "./App.module.css";
import { TracksCell } from "./components/tracks-cell";
import { TrackTaskRow } from "./components/tracks-task-row";
import { TableTrack } from "./components/table-track";
import { TracksActions } from "./components/tracks-actions";
import { TracksSummaryRow } from "./components/tracks-summary-row";
import { TracksDayHeadCell } from "./components/tracks-day-head-cell";
import { TracksTable } from "./components/tracks-table";
import { useTracks } from "./hooks/use-tracks";
import { TracksFilter } from "./components/tracks-filters";
import { useTracksFilter } from "./hooks/use-tracks-filter";
import { useTasks } from "./hooks/use-tasks";
import { useTableComputing } from "./hooks/use-table-computing";
import { useTrackForm } from "./hooks/use-track-form";
import { useTrackModal } from "./hooks/use-track-modal";

const App = () => {
  const { tracks, deleteTrack, updateTrack, createTrack } = useTracks();
  const { filteredTracks, filters, setFilters, visibleDays } = useTracksFilter({
    tracks,
  });
  const { uniqueTasks } = useTasks({ tracks: filteredTracks });

  const { getDayTotal, getTotal, getDayTracks, getTaskTotal } =
    useTableComputing({ tracks: filteredTracks });

  const {cellClick, close, isOpenModal, createClick, trackClick, selectedCell, selectedTrack} = useTrackModal()

  const { handleInputChange, handleSubmit, formData } = useTrackForm({
    ...filters,
    selectedCell,
    selectedTrack,
    createTrack,
    updateTrack
  });

  return (
    <div className={styles.container}>
      <TracksFilter
        {...filters}
        {...setFilters}
        actions={
          <button
            className={styles.button}
            onClick={() => createClick()}
          >
            Add Track
          </button>
        }
      />

      <TracksTable
        days={visibleDays.map((day) => (
          <TracksDayHeadCell
            {...filters}
            day={day}
          />
        ))}
      >
        {uniqueTasks.map((task) => (
          <TrackTaskRow
            task={task}
            getTaskTotal={getTaskTotal}
            days={visibleDays.map((day) => (
              <TracksCell
                day={day}
                task={task}
                onCellClick={cellClick}
                getDayTracks={getDayTracks}
                tracks={getDayTracks(day, task).map((track) => (
                  <TableTrack
                    key={track.id}
                    track={track}
                    actions={
                      <TracksActions
                        onDeleteTrack={deleteTrack}
                        onUpdateTrack={trackClick}
                        track={track}
                      />
                    }
                  />
                ))}
              />
            ))}
          />
        ))}
        <TracksSummaryRow
          getDayTotal={getDayTotal}
          getMonthTotal={getTotal}
          visibleDays={visibleDays}
        />
      </TracksTable>

      {isOpenModal && (
        <div
          className={styles.modalOverlay}
          onClick={() => close()}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2>{selectedTrack ? "Edit Track" : "Add Track"}</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="task">Task:</label>
                <input
                  type="text"
                  id="task"
                  name="task"
                  value={formData.task}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="hours">Hours:</label>
                <input
                  type="number"
                  id="hours"
                  name="hours"
                  value={formData.hours}
                  onChange={handleInputChange}
                  min="0"
                  step="0.5"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="date">Date:</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.buttonGroup}>
                <button type="submit" className={styles.button}>
                  {selectedTrack ? "Update" : "Add"} Track
                </button>
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => close()}
                  style={{ backgroundColor: "#6c757d" }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
