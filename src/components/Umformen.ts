// The logic of Umformen.vue: a sentence in one style and its rewriting in the other, chosen among three or laid from
// cards. Sentences and forms come from Stil.ts.
import { PLANS, cards, explain, flipped, nominal, verbal, type Plan } from "./Stil.ts";
import { order, pick } from "./Zufall.ts";

export interface Props {
  art: "auswahl" | "karten";
}

export interface Option {
  text: string;
  error: "" | "fall" | "sinn";
}

export interface Task {
  art: Props["art"];
  target: "nominal" | "verbal";
  plan: Plan;
  given: string;
  /** auswahl: the right option first, then the wrong case and the shifted sense. */
  options: Option[];
  cards: string[];
  right: string[];
  zeigen: number[];
}

export type Answer = number | number[];

export function generate(seed: number, props: Props): Task {
  const plan = pick(PLANS, seed);
  const round = Math.floor((Math.max(1, seed) - 1) / PLANS.length);
  const target = (seed + round) % 2 === 1 ? "nominal" : "verbal";
  const given = target === "nominal" ? verbal(plan) : nominal(plan);
  const make = target === "nominal" ? nominal : verbal;
  const wrongSubject = target === "nominal" ? plan.wrongCase : plan.wrongSubject;
  // the sense shifts by the time word or by swapping who does what, in turn
  const shifted =
    (seed + round) % 4 < 2
      ? make(plan, { time: flipped(plan) })
      : make(plan, { main: target === "nominal" ? plan.nominalShifted : plan.verbalShifted });
  const options: Option[] = [
    { text: make(plan), error: "" },
    { text: make(plan, { subject: wrongSubject }), error: "fall" },
    { text: shifted, error: "sinn" },
  ];
  const laid = cards(plan, target);
  let zeigen = order(props.art === "auswahl" ? options.length : laid.cards.length, seed);
  if (props.art === "karten" && zeigen.every((x, i) => x === i)) zeigen = [...zeigen].reverse();
  return { art: props.art, target, plan, given, options, cards: laid.cards, right: laid.right, zeigen };
}

const sentence = (task: Task, answer: readonly number[]) => {
  const text = answer.map((i) => task.cards[i] ?? "").join(" ");
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
};

export function check(task: Task, answer: Answer): boolean {
  if (task.art === "auswahl") return typeof answer === "number" && task.options[answer]?.error === "";
  if (!Array.isArray(answer) || new Set(answer).size !== task.cards.length) return false;
  return task.right.includes(sentence(task, answer));
}

export function solution(task: Task): Answer {
  return task.art === "auswahl" ? 0 : task.cards.map((_, i) => i);
}

export function wrong(task: Task): Answer {
  if (task.art === "auswahl") return 1;
  const list = task.cards.map((_, i) => i);
  return [list[1] ?? 1, list[0] ?? 0, ...list.slice(2)];
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const hint = explain(task.plan, task.target);
  if (task.art === "karten") return `Die Reihenfolge ergibt noch keinen richtigen Satz. ${hint}`;
  const error = typeof answer === "number" ? task.options[answer]?.error : undefined;
  if (error === "fall") return `Ein Fall stimmt nicht. ${hint}`;
  return `Der Sinn hat sich verschoben: Prüfe die Konjunktion oder Präposition und wer was tut. ${hint}`;
}

export function asText(answer: Answer, task: Task): string {
  if (Array.isArray(answer)) return sentence(task, answer);
  return task.options[answer]?.text ?? "";
}

const goal = (task: Task) => (task.target === "nominal" ? "Nominalstil" : "Verbalstil");

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const list =
    task.art === "auswahl"
      ? task.zeigen.map((i) => `- ${task.options[i]?.text ?? ""}`).join("\n")
      : task.zeigen.map((i) => `- ${task.cards[i] ?? ""}`).join("\n");
  return {
    task: `Forme in den ${goal(task)} um: „${task.given}“\n\n${list}`,
    solution: `${asText(solution(task), task)} ${explain(task.plan, task.target)}`,
  };
}

export const about = {
  task: "Ein Satz im Verbal- oder Nominalstil soll in den anderen Stil umgeformt werden: eine von drei Umformungen wählen oder Karten in die richtige Reihenfolge tippen.",
  answer: "Die gewählte Umformung oder die gelegten Karten.",
  correct: "Richtig, wenn Fälle und Sinn stimmen. Jede richtige Wortstellung gilt.",
  mistakes: ["Ein falscher Fall oder ein verschobener Sinn."],
};
