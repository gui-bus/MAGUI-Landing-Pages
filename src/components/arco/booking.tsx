"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const Booking = createContext<{ treatment: string; choose: (value: string) => void } | null>(null);

export function ArcoBooking({ children }: { children: ReactNode }) {
  const [treatment, choose] = useState("");
  return <Booking.Provider value={{ treatment, choose }}>{children}</Booking.Provider>;
}

export function useBooking() {
  const booking = useContext(Booking);
  if (!booking) throw new Error("ArcoBooking is required");
  return booking;
}
