import { expect, test } from "vite-plus/test";
import { PLANS, cards, explain, mixed, nominal, phrase, verbal } from "./Stil.ts";

const first = PLANS[0]!;

test("the example pair of the brief", () => {
  expect(nominal(first)).toBe("Nach der Landung des Kühlschranks auf dem Dach erfolgte die Begrüßung durch die Möwen.");
  expect(verbal(first)).toBe("Nachdem der Kühlschrank auf dem Dach gelandet war, begrüßten ihn die Möwen.");
});

test("gender gives the article after nach and vor, the genitive after während", () => {
  expect(phrase(PLANS[3]!)).toBe("vor dem Beginn");
  expect(phrase(PLANS[4]!)).toBe("während der Landung");
  expect(explain(first, "nominal")).toContain("‚die Landung des Kühlschranks‘");
});

test("every plan gives whole sentences and both word orders are accepted", () => {
  for (const plan of PLANS) {
    for (const text of [verbal(plan), nominal(plan), mixed(plan, "nominal"), mixed(plan, "verbal")])
      expect(text).toMatch(/^[A-ZÄÖÜ].*\.$/u);
    expect(cards(plan, "nominal").right).toHaveLength(2);
    expect(cards(plan, "nominal").right[0]).toBe(nominal(plan));
    expect(cards(plan, "verbal").right[0]).toBe(verbal(plan));
  }
});
