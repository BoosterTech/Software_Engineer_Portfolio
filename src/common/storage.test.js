import { screen } from "@testing-library/react";
import { renderWithProviders } from "test-utils";

import { readStorage, writeStorage } from "./storage";

const blockStorage = () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("SecurityError");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("SecurityError");
  });
};

describe("storage wrappers", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("reads and writes values normally", () => {
    writeStorage("key", "value");
    expect(readStorage("key")).toBe("value");
  });

  it("readStorage returns null when storage throws", () => {
    blockStorage();
    expect(readStorage("theme")).toBeNull();
  });

  it("writeStorage does not throw when storage throws", () => {
    blockStorage();
    expect(() => writeStorage("key", "value")).not.toThrow();
  });

  it("providers still render when storage is unavailable", () => {
    blockStorage();
    renderWithProviders(<div>app content</div>);
    expect(screen.getByText("app content")).toBeInTheDocument();
  });
});
