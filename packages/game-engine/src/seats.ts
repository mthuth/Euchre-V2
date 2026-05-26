export type ControllerType = "human" | "ai";
export type Team = "north-south" | "east-west";
export type SeatIndex = 0 | 1 | 2 | 3;

export interface Seat {
  readonly seatIndex: SeatIndex;
  readonly team: Team;
  readonly displayName: string;
  readonly controller: ControllerType;
}

export function createStandardSeats(): Seat[] {
  return [
    { seatIndex: 0, team: "north-south", displayName: "You", controller: "human" },
    { seatIndex: 1, team: "east-west", displayName: "AI Left", controller: "ai" },
    { seatIndex: 2, team: "north-south", displayName: "AI Partner", controller: "ai" },
    { seatIndex: 3, team: "east-west", displayName: "AI Right", controller: "ai" }
  ];
}

export function nextSeatIndex(seatIndex: SeatIndex): SeatIndex {
  return ((seatIndex + 1) % 4) as SeatIndex;
}

export function partnerSeatIndex(seatIndex: SeatIndex): SeatIndex {
  return ((seatIndex + 2) % 4) as SeatIndex;
}
