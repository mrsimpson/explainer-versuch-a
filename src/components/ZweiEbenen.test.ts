import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./ZweiEbenen.ts";

const props: Props = {
  faelle: [
    {
      situation: "s",
      aeusserung: "a",
      sache: [{ text: "1", richtig: true }, { text: "2" }, { text: "3" }],
      beziehung: [{ text: "1" }, { text: "2", richtig: true }, { text: "3" }],
      signal: "schon wieder",
    },
  ],
};

test("both levels have to fit", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(solution(task)).toEqual({ sache: 0, beziehung: 1 });
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(check(task, { sache: 0, beziehung: 0 })).toBe(false);
  }
  expect(reason(generate(1, props), { sache: 0, beziehung: 0 })).toContain("schon wieder");
});
