import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./Wortnetz.ts";

const net: Props = {
  modus: "verbinden",
  eintraege: [
    {
      wort: "Preiserhöhung",
      kandidaten: [
        { text: "Preisanpassung", verbindung: "Synonym", probe: "p" },
        { text: "Preissenkung", verbindung: "Gegenwort", probe: "p" },
      ],
    },
  ],
};
const card: Props = {
  modus: "steckbrief",
  eintraege: [{ wort: "Kita", ursache: "Sprachökonomie", wertung: "neutral", grund: "sachlich" }],
};

test("each connection counts", () => {
  const task = generate(1, net);
  expect(check(task, solution(task))).toBe(true);
  expect(check(task, wrong(task))).toBe(false);
  expect(check(task, { verbindungen: ["Synonym", "Synonym"] })).toBe(false);
  expect(reason(task, { verbindungen: ["Synonym", "Synonym"] })).toContain("Preissenkung");
});

test("the profile card checks cause and valuation", () => {
  const task = generate(1, card);
  expect(check(task, { ursache: "Sprachökonomie", wertung: "neutral" })).toBe(true);
  expect(reason(task, { ursache: "Sprachkontakt", wertung: "neutral" })).toContain("aus einer anderen Sprache");
  expect(reason(task, { ursache: "Sprachökonomie", wertung: "abwertend" })).toContain("sachlich");
});
