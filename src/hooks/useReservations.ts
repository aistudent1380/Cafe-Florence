import { useCallback, useEffect, useState } from 'react';
import { toPersianDigits } from '../utils/persian';

export type SeatingPreferenceId = 'window' | 'quiet_indoor' | 'outdoor';

export interface TableReservation {
  id: string;
  code: string;
  guestName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seating: SeatingPreferenceId;
  seatingLabel: string;
  note: string;
  createdAt: string;
}

export interface CreateReservationInput {
  guestName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seating: SeatingPreferenceId;
  seatingLabel: string;
  note: string;
}

const RESERVATIONS_STORAGE_KEY = 'florence_table_reservations_v1';

function loadReservations(): TableReservation[] {
  try {
    const raw = window.localStorage.getItem(RESERVATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is TableReservation =>
        typeof entry?.id === 'string' &&
        typeof entry?.code === 'string' &&
        typeof entry?.guestName === 'string' &&
        typeof entry?.date === 'string' &&
        typeof entry?.timeSlot === 'string'
    );
  } catch {
    return [];
  }
}

export function useReservations() {
  const [reservations, setReservations] = useState<TableReservation[]>(() => loadReservations());

  useEffect(() => {
    try {
      window.localStorage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [reservations]);

  const createReservation = useCallback((input: CreateReservationInput): TableReservation => {
    const codeNum = Math.floor(1000 + Math.random() * 9000);
    const now = new Date();
    const record: TableReservation = {
      id: `res-${Date.now()}-${codeNum}`,
      code: `RS-${toPersianDigits(codeNum)}`,
      guestName: input.guestName.trim(),
      phone: input.phone.trim(),
      date: input.date,
      timeSlot: input.timeSlot,
      guests: input.guests,
      seating: input.seating,
      seatingLabel: input.seatingLabel,
      note: input.note.trim(),
      createdAt: toPersianDigits(
        now.toLocaleString('fa-IR', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      ),
    };
    setReservations((prev) => [record, ...prev].slice(0, 10));
    return record;
  }, []);

  const cancelReservation = useCallback((id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  }, []);

  return {
    reservations,
    createReservation,
    cancelReservation,
  };
}
