import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("starts without account, login, house-rule, or difficulty gates", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: /start local game/i })).toBeInTheDocument();
    expect(screen.queryByText(/login/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/difficulty/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/house rule/i)).not.toBeInTheDocument();
  });

  it("shows one human seat and three visible AI seats after local game start", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /start local game/i }));

    expect(screen.getAllByRole("article")).toHaveLength(4);
    expect(screen.getByText("Human player")).toBeInTheDocument();
    expect(screen.getAllByText("AI-controlled")).toHaveLength(3);
    expect(screen.getByText(/NS 0 \/ EW 0/i)).toBeInTheDocument();
    expect(screen.getByText(/not selected/i)).toBeInTheDocument();
  });
});
