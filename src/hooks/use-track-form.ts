import { useEffect, useState } from "react";
import { type Track } from "./use-tracks";

export function useTrackForm({
  selectedYear,
  selectedMonth,
  selectedCell,
  selectedTrack,
  createTrack,
  updateTrack
}: {
  selectedYear: number;
  selectedMonth: number;
  selectedCell: {day: number; task: string} | null
  selectedTrack: Track | null

  createTrack: (track: Omit<Track, "id">) => void;
  updateTrack: (track: Track) => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    task: "",
    hours: 0,
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if(selectedTrack) {
        setFormData({
            name: selectedTrack.name,
            task: selectedTrack.task,
            hours: selectedTrack.hours,
            date: selectedTrack.date,
        })
    } else if (selectedCell) {
      setFormData((prev) => ({
        ...prev,
        task: selectedCell.task,
        date: `${selectedYear}-${String(selectedMonth + 1).padStart(
          2,
          "0"
        )}-${String(selectedCell.day).padStart(2, "0")}`,
      }));
    } else {
      setFormData({
        name: "",
        task: "",
        hours: 0,
        date: new Date().toISOString().split("T")[0],
      });
    }
  }, [selectedCell, selectedMonth, selectedYear, selectedTrack]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCell && selectedTrack) {
      updateTrack({
        ...selectedTrack,
        name: formData.name,
        task: formData.task,
        hours: formData.hours,
        date: formData.date,
      });
    } else {
      createTrack({
        name: formData.name,
        task: formData.task,
        hours: formData.hours,
        date: formData.date,
      });
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "hours" ? parseFloat(value) || 0 : value,
    }));
  };

  return {
    formData,
    handleSubmit,
    handleInputChange,
  };
}
