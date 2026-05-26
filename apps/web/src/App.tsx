import { useEffect, useMemo, useState } from "react";
import { chooseMvpAiAction, type AiDecisionResult } from "@euchre/ai";
import { clearAiFeedback, exportAiFeedback, saveAiFeedback } from "./aiFeedback";
import {
  applyAction,
  buildDeck,
  cardId,
  createInitialMatch,
  getLegalActions,
  MVP_STANDARD_RULES,
  type Card,
  type LegalAction,
  type MatchState
} from "@euchre/game-engine";

export function App() {
  const autoplay = useMemo(() => new URLSearchParams(window.location.search).get("autoplay") === "1", []);
  const [match, setMatch] = useState<MatchState | null>(() => (autoplay ? createInitialMatch() : null));
  const [lastAiDecision, setLastAiDecision] = useState<AiDecisionResult | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackStatus, setFeedbackStatus] = useState("");
  const [feedbackExport, setFeedbackExport] = useState("");
  const deck = useMemo(() => buildDeck(), []);
  const activeSeat = match?.seats[match.hand.activeSeatIndex];
  const humanLegalActions = useMemo(
    () => (match ? getLegalActions(match, 0).filter((action) => action.seatIndex === 0) : []),
    [match]
  );

  useEffect(() => {
    if (!match || match.phase === "completed" || !activeSeat || (!autoplay && activeSeat.controller !== "ai")) {
      return;
    }

    const aiLegalActions = getLegalActions(match, activeSeat.seatIndex);

    if (aiLegalActions.length === 0) {
      return;
    }

    const timerId = window.setTimeout(() => {
      if (autoplay) {
        setMatch((currentMatch) =>
          currentMatch ? applyAction(currentMatch, chooseAutoplayAction(aiLegalActions)) : currentMatch
        );
        return;
      }

      const decision = chooseMvpAiAction({
        seatIndex: activeSeat.seatIndex,
        legalActions: aiLegalActions,
        hand: match.hand.hands[activeSeat.seatIndex],
        upCard: match.hand.upCard,
        trump: match.hand.trump,
        currentTrick: match.hand.currentTrick
      });
      setLastAiDecision(decision);
      setFeedbackStatus("");
      setMatch((currentMatch) => (currentMatch ? applyAction(currentMatch, decision.action) : currentMatch));
    }, autoplay ? 20 : 650);

    return () => window.clearTimeout(timerId);
  }, [activeSeat, autoplay, match]);

  if (!match) {
    return (
      <main className="app-shell">
        <section className="setup-panel" aria-labelledby="setup-heading">
          <p className="eyebrow">EPIC-001 Development</p>
          <h1 id="setup-heading">Solo Euchre MVP</h1>
          <p>
            Start a standard local game with one human seat, three AI-filled seats, no account, and no
            multiplayer dependency.
          </p>
          <button type="button" onClick={() => setMatch(createInitialMatch())}>
            Start Local Game
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="game-shell">
      <header className="table-header">
        <div>
          <p className="eyebrow">Standard rules</p>
          <h1>Local Euchre Table</h1>
        </div>
        <dl>
          <div>
            <dt>Deck</dt>
            <dd>{deck.length} cards</dd>
          </div>
          <div>
            <dt>Score</dt>
            <dd>
              NS {match.score["north-south"]} / EW {match.score["east-west"]}
            </dd>
          </div>
          <div>
            <dt>Target</dt>
            <dd>{MVP_STANDARD_RULES.winningScore} points</dd>
          </div>
          <div>
            <dt>Ranking</dt>
            <dd>Unranked</dd>
          </div>
        </dl>
      </header>

      <section className="seat-grid" aria-label="Table seats">
        {match.seats.map((seat) => (
          <article
            className={seat.seatIndex === match.hand.activeSeatIndex ? "seat-card active" : "seat-card"}
            key={seat.seatIndex}
          >
            <span>Seat {seat.seatIndex + 1}</span>
            <h2>{seat.displayName}</h2>
            <p>{seat.controller === "ai" ? "AI-controlled" : "Human player"}</p>
            <small>{seat.team}</small>
            {seat.seatIndex === match.hand.dealerIndex ? <strong>Dealer</strong> : null}
          </article>
        ))}
      </section>

      <section className="table-state" aria-label="Game status">
        <div>
          <h2>Hand</h2>
          <dl>
            <div>
              <dt>Phase</dt>
              <dd>{match.phase}</dd>
            </div>
            <div>
              <dt>Active</dt>
              <dd>{activeSeat?.displayName}</dd>
            </div>
            <div>
              <dt>Up-card</dt>
              <dd>{formatCard(match.hand.upCard)}</dd>
            </div>
            <div>
              <dt>Trump</dt>
              <dd>{match.hand.trump ?? "Not selected"}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h2>Current Trick</h2>
          {match.hand.currentTrick.length === 0 ? (
            <p>No cards played.</p>
          ) : (
            <ol>
              {match.hand.currentTrick.map((play) => (
                <li key={`${play.seatIndex}-${cardId(play.card)}`}>
                  Seat {play.seatIndex + 1}: {formatCard(play.card)}
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <section className="human-panel" aria-label="Available actions">
        <h2>Your Actions</h2>
        {match.phase === "completed" && match.result ? (
          <div data-testid="match-result">
            <p>
              {match.result.winningTeam} won {match.result.finalScore["north-south"]} to{" "}
              {match.result.finalScore["east-west"]}. This local result is unranked.
            </p>
            <button type="button" onClick={() => setMatch(createInitialMatch())}>
              Restart Local Game
            </button>
          </div>
        ) : humanLegalActions.length === 0 ? (
          <p>Waiting for {activeSeat?.displayName}.</p>
        ) : (
          <div className="action-list">
            {humanLegalActions.map((action) => (
              <button
                type="button"
                key={actionKey(action)}
                onClick={() =>
                  setMatch((currentMatch) => (currentMatch ? applyAction(currentMatch, action) : currentMatch))
                }
              >
                {actionLabel(action)}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="hand-panel" aria-label="Your hand">
        <h2>Your Hand</h2>
        <div className="card-row">
          {match.hand.hands[0].map((card) => (
            <span className="playing-card" key={cardId(card)}>
              {formatCard(card)}
            </span>
          ))}
        </div>
      </section>

      {lastAiDecision ? (
        <section className="decision-panel" aria-label="Latest AI decision">
          <details>
            <summary>Latest AI Decision</summary>
            <dl>
              <div>
                <dt>AI Version</dt>
                <dd>{lastAiDecision.configId}</dd>
              </div>
              <div>
                <dt>Reason</dt>
                <dd>{lastAiDecision.explanation.displayText}</dd>
              </div>
              <div>
                <dt>Rules</dt>
                <dd>{lastAiDecision.explanation.ruleReferences.join(", ")}</dd>
              </div>
              <div>
                <dt>Heuristics</dt>
                <dd>{lastAiDecision.explanation.heuristicReferences.join(", ")}</dd>
              </div>
            </dl>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                saveAiFeedback(lastAiDecision, feedbackText);
                setFeedbackText("");
                setFeedbackStatus("Feedback saved locally for review.");
                setFeedbackExport("");
              }}
            >
              <label htmlFor="ai-feedback">Feedback</label>
              <textarea
                id="ai-feedback"
                minLength={3}
                required
                value={feedbackText}
                onChange={(event) => setFeedbackText(event.target.value)}
                placeholder="What looked good or questionable about this AI decision?"
              />
              <button type="submit">Save Feedback</button>
              {feedbackStatus ? <p>{feedbackStatus}</p> : null}
            </form>
            <div className="feedback-tools">
              <button type="button" onClick={() => setFeedbackExport(exportAiFeedback())}>
                Export Feedback
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAiFeedback();
                  setFeedbackStatus("Local feedback cleared.");
                  setFeedbackExport("");
                }}
              >
                Clear Feedback
              </button>
            </div>
            {feedbackExport ? (
              <textarea aria-label="Feedback export" readOnly value={feedbackExport} />
            ) : null}
          </details>
        </section>
      ) : null}

      <section className="status-strip" aria-label="Recent message">
        <p>{match.recentMessage}</p>
      </section>
    </main>
  );
}

function actionKey(action: LegalAction): string {
  if ("card" in action) {
    return `${action.type}-${cardId(action.card)}`;
  }

  if ("trump" in action) {
    return `${action.type}-${action.trump}`;
  }

  if ("alone" in action) {
    return `${action.type}-${action.alone}`;
  }

  return action.type;
}

function actionLabel(action: LegalAction): string {
  switch (action.type) {
    case "pass":
      return "Pass";
    case "order-up":
      return `Order up ${action.trump}`;
    case "call-trump":
      return `Call ${action.trump}`;
    case "discard":
      return `Discard ${formatCard(action.card)}`;
    case "go-alone":
      return action.alone ? "Go alone" : "Play with partner";
    case "play-card":
      return `Play ${formatCard(action.card)}`;
  }
}

function chooseAutoplayAction(legalActions: readonly LegalAction[]): LegalAction {
  const preferredAction =
    legalActions.find((action) => action.type === "order-up") ??
    legalActions.find((action) => action.type === "call-trump") ??
    legalActions.find((action) => action.type === "go-alone" && !action.alone) ??
    legalActions.find((action) => action.type === "discard") ??
    legalActions.find((action) => action.type === "play-card") ??
    legalActions[0];

  if (!preferredAction) {
    throw new Error("Autoplay could not find a legal action.");
  }

  return preferredAction;
}

function formatCard(card: Card): string {
  return `${card.rank} ${suitSymbol(card.suit)}`;
}

function suitSymbol(suit: Card["suit"]): string {
  switch (suit) {
    case "clubs":
      return "clubs";
    case "diamonds":
      return "diamonds";
    case "hearts":
      return "hearts";
    case "spades":
      return "spades";
  }
}
