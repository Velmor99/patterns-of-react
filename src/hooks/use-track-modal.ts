import { useState } from "react";
import type { Track } from "./use-tracks";

export function useTrackModal() {
  const [isCreate, setIsCreate] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{
    day: number;
    task: string;
  } | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

  const cellClick = (day: number, task: string) => {
    setSelectedCell({ day, task });
    setSelectedTrack(null);
    setIsCreate(true)
  };

  const trackClick = (track: Track) => {
    setSelectedCell(null);
    setSelectedTrack(track);
    setIsCreate(true)
  };

  const createClick = () => {
    setSelectedCell(null);
    setSelectedTrack(null);
    setIsCreate(true)
  }

  const isOpenModal = isCreate || selectedCell !== null || selectedTrack !== null;

  const close = () => {
    setSelectedCell(null);
    setSelectedTrack(null);
  };
  return {
    isOpenModal,
    selectedCell,
    selectedTrack,
    cellClick,
    trackClick,
    close,
    createClick,
  };
}
