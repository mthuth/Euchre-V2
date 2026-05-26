import type { Card, Suit } from "./cards";

export type LegalAction =
  | { readonly type: "pass"; readonly seatIndex: number }
  | { readonly type: "order-up"; readonly seatIndex: number; readonly trump: Suit }
  | { readonly type: "call-trump"; readonly seatIndex: number; readonly trump: Suit }
  | { readonly type: "discard"; readonly seatIndex: number; readonly card: Card }
  | { readonly type: "go-alone"; readonly seatIndex: number; readonly alone: boolean }
  | { readonly type: "play-card"; readonly seatIndex: number; readonly card: Card };

export interface ActionResult<State> {
  readonly accepted: boolean;
  readonly state: State;
  readonly reason?: string;
}
