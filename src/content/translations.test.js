import { icons } from "features/portfolio/Contact/contactIcons";

import projects from "./projects";
import { translations } from "./translations";

const expected = Object.keys(translations).sort();

const keyPaths = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    // Arrays recurse too — index paths (features.0.subtitle) must match
    // across languages or a field deleted inside a collection passes
    // undetected (re-audit counterexample).
    return value && typeof value === "object" ? keyPaths(value, path) : [path];
  });

describe("content language parity", () => {
  it("translations has English, Polish, and Spanish", () => {
    expect(expected).toEqual(["English", "Polish", "Spanish"]);
  });

  it("every translated project field exists in every language", () => {
    for (const project of projects) {
      for (const field of [
        "title",
        "description",
        "GitHubPagesURLTag",
        "GitHubRepoURLTag",
      ]) {
        if (project[field]) {
          expect(Object.keys(project[field]).sort()).toEqual(expected);
        }
      }
    }
  });

  it("contact icon labels exist in every language", () => {
    for (const icon of icons) {
      expect(Object.keys(icon.label).sort()).toEqual(expected);
    }
  });

  it("all language trees expose the same key structure", () => {
    const reference = keyPaths(translations.English).sort();
    for (const lang of expected.filter((lang) => lang !== "English")) {
      expect(keyPaths(translations[lang]).sort()).toEqual(reference);
    }
  });
});
