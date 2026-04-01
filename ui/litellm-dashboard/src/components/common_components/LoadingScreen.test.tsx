import { describe, expect, it } from "vitest";
import { renderWithProviders, screen } from "../../../tests/test-utils";
import LoadingScreen from "./LoadingScreen";

describe("LoadingScreen", () => {
  it("should render", () => {
    renderWithProviders(<LoadingScreen />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });
});