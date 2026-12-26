import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./Regler.ts";

const scale = { links: "Dialekt", rechts: "Standardsprache", stufen: ["a", "b", "c", "d", "e"] };
const aussage = {
  neutral: "N.",
  beschoenigt: "B.",
  schlagwort: "S.",
  verallgemeinerung: "V.",
  suggestiv: "F?",
  rhetorisch: "R?",
};

test("built tasks: many seeds, solution right, wrong wrong, a reason", () => {
  for (const props of [
    { ...scale, modus: "einordnen", bauplan: "stil" },
    { ...scale, modus: "einordnen", bauplan: "einfluss", aussagen: [aussage, aussage, aussage] },
  ] satisfies Props[]) {
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(generate(seed, props)).toEqual(task);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toBeTruthy();
      expect(task.stufen[0]).toBeGreaterThanOrEqual(1);
      expect(task.stufen[0]).toBeLessThanOrEqual(5);
    }
  }
});

test("a defensible neighbouring step counts too", () => {
  const props: Props = { ...scale, modus: "einordnen", aufgaben: [{ text: "x", stufe: 2, auch: [1], merkmal: "m" }] };
  const task = generate(1, props);
  expect(check(task, 1)).toBe(true);
  expect(check(task, 2)).toBe(true);
  expect(check(task, 4)).toBe(false);
});

test("reihe: only the order from left to right is right and the page never starts solved", () => {
  const fassungen = [1, 3, 5].map((stufe) => ({ text: `t${stufe}`, stufe, merkmal: "m" }));
  const props: Props = { ...scale, modus: "reihe", aufgaben: [{ text: "s", fassungen }] };
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(task.zeigen).not.toEqual([0, 1, 2]);
    expect(check(task, [0, 1, 2])).toBe(true);
    expect(check(task, task.zeigen)).toBe(false);
  }
});

test("fassung: the version of the asked step", () => {
  const fassungen = [1, 3, 5].map((stufe) => ({ text: `t${stufe}`, stufe, merkmal: "m" }));
  const props: Props = { ...scale, modus: "fassung", aufgaben: [{ text: "s", stufe: 3, fassungen }] };
  const task = generate(1, props);
  expect(check(task, 1)).toBe(true);
  expect(check(task, 0)).toBe(false);
});
