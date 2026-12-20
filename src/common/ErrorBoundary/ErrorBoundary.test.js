import { screen } from "@testing-library/react";
import ErrorBoundary from "common/ErrorBoundary";
import { renderWithProviders } from "test-utils";

const Thrower = () => {
  throw new Error("boom");
};

describe("ErrorBoundary", () => {
  it("renders children when nothing throws", () => {
    renderWithProviders(
      <ErrorBoundary>
        <p>safe subtree</p>
      </ErrorBoundary>
    );
    expect(screen.getByText("safe subtree")).toBeInTheDocument();
  });

  it("renders the translated fallback and logs the error", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    renderWithProviders(
      <ErrorBoundary>
        <Thrower />
      </ErrorBoundary>
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Something went wrong");
    expect(
      screen.getByRole("button", { name: "Reload page" })
    ).toBeInTheDocument();
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("translates the fallback", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    renderWithProviders(
      <ErrorBoundary>
        <Thrower />
      </ErrorBoundary>,
      { initialLanguage: "Polish" }
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Coś poszło nie tak");
    vi.restoreAllMocks();
  });
});
