import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./Umformen.ts";

test("many seeds: one option of three is right, all three differ; cards have a solution", () => {
  for (const props of [{ art: "auswahl" }, { art: "karten" }] satisfies Props[]) {
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(generate(seed, props)).toEqual(task);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toContain("Nomen");
      expect(new Set(task.options.map((o) => o.text)).size).toBe(3);
    }
  }
});
