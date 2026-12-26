// The logic of Regler.vue, a scale between two poles with five steps. Three modes: einordnen (put an utterance on a
// step), fassung (choose the version of a message that fits a step), reihe (order utterances from the left pole to the
// right). Tasks come from a stock (aufgaben) or are built (bauplan: Stil.ts or means of influence).
import { PLANS, mixed, nominal, verbal } from "./Stil.ts";
import { order, pick } from "./Zufall.ts";

export interface Fassung {
  text: string;
  /** The step, 1 (left pole) to 5 (right pole). */
  stufe: number;
  /** The feature a learner can point at. */
  merkmal: string;
}

export interface Aufgabe {
  /** einordnen: the utterance; fassung: the message; reihe: the situation. */
  text: string;
  stufe?: number;
  /** Further steps that can be defended. */
  auch?: number[];
  merkmal?: string;
  fassungen?: Fassung[];
}

/** A neutral statement and the means of influence that can be added to it. */
export interface Aussage {
  neutral: string;
  beschoenigt: string;
  schlagwort: string;
  verallgemeinerung: string;
  suggestiv: string;
  rhetorisch: string;
}

export interface Props {
  modus: "einordnen" | "fassung" | "reihe";
  links: string;
  rechts: string;
  stufen: string[];
  aufgaben?: Aufgabe[] | undefined;
  bauplan?: "stil" | "einfluss" | undefined;
  aussagen?: Aussage[] | undefined;
}

export interface Task {
  modus: Props["modus"];
  text: string;
  /** The right steps, first the usual one (einordnen, fassung). */
  stufen: number[];
  merkmal: string;
  /** For a built task: what to look at after a wrong answer, without naming the step. */
  tipp?: string;
  /** Versions or utterances, in the order of the stock. */
  fassungen: Fassung[];
  /** The order in which the page shows them. */
  zeigen: number[];
}

export type Answer = number | number[];

/** The means and how many steps each moves towards "beeinflussen". */
const MEANS = [
  { key: "beschoenigt", weight: 1, name: "ein beschönigendes Wort" },
  { key: "schlagwort", weight: 1, name: "ein Schlagwort" },
  { key: "verallgemeinerung", weight: 1, name: "eine Verallgemeinerung" },
  { key: "suggestiv", weight: 2, name: "eine suggestive Frage" },
  { key: "rhetorisch", weight: 2, name: "eine rhetorische Frage" },
] as const;

/** No means, or up to three of them; one of the two questions at most. */
const MIXES: readonly (readonly number[])[] = [
  [],
  [0],
  [3],
  [1, 2],
  [4],
  [0, 1],
  [2, 3],
  [],
  [2],
  [0, 1, 4],
  [1],
  [0, 3],
];

function built(seed: number, props: Props): { text: string; stufe: number; merkmal: string } {
  if (props.bauplan === "stil") {
    const plan = pick(PLANS, seed);
    const kind = (seed + Math.floor((seed - 1) / PLANS.length)) % 4;
    if (kind === 0)
      return {
        text: verbal(plan),
        stufe: 1,
        merkmal: "Beide Handlungen stehen in Verben, der Satz hat einen Nebensatz.",
      };
    if (kind === 1)
      return { text: nominal(plan), stufe: 5, merkmal: "Beide Handlungen stehen in Nomen, es gibt keinen Nebensatz." };
    return {
      text: mixed(plan, kind === 2 ? "nominal" : "verbal"),
      stufe: 3,
      merkmal: "Eine Handlung steht in einem Nomen, die andere in einem Verb.",
    };
  }
  const aussage = pick(props.aussagen ?? [], seed);
  const mix = pick(MIXES, seed + Math.floor((seed - 1) / (props.aussagen?.length ?? 1)));
  const used = mix.map((i) => MEANS[i] ?? MEANS[0]);
  const has = (key: string) => used.some((mean) => mean.key === key);
  const text = [
    has("beschoenigt") ? aussage.beschoenigt : aussage.neutral,
    ...used.filter((mean) => mean.key !== "beschoenigt").map((mean) => aussage[mean.key]),
  ].join(" ");
  const sum = used.reduce((total, mean) => total + mean.weight, 0);
  const merkmal = used.length
    ? `Mittel im Text: ${used.map((mean) => mean.name).join(", ")}.`
    : "Der Text nennt nur, was geschieht. Er enthält kein Mittel der Beeinflussung.";
  return { text, stufe: Math.min(5, 1 + sum), merkmal };
}

/** Puts a statement in quotation marks, unless it already quotes someone itself. */
export function zitat(text: string): string {
  return text.includes("„") ? text : `„${text}“`;
}

export function generate(seed: number, props: Props): Task {
  if (props.bauplan) {
    const { text, stufe, merkmal } = built(seed, props);
    const tipp =
      props.bauplan === "stil"
        ? "Suche beide Handlungen: Steht jede in einem Verb oder in einem Nomen?"
        : "Zähle die Mittel: Welche Wörter und Fragen sollen lenken?";
    return { modus: "einordnen", text, stufen: [stufe], merkmal, tipp, fassungen: [], zeigen: [] };
  }
  const aufgabe = pick(props.aufgaben ?? [], seed);
  const fassungen = aufgabe.fassungen ?? [];
  let zeigen = order(fassungen.length, seed);
  if (props.modus === "reihe" && same(zeigen, sorted(fassungen))) zeigen = [...zeigen.slice(1), ...zeigen.slice(0, 1)];
  return {
    modus: props.modus,
    text: aufgabe.text,
    stufen: aufgabe.stufe === undefined ? [] : [aufgabe.stufe, ...(aufgabe.auch ?? [])],
    merkmal: aufgabe.merkmal ?? "",
    fassungen,
    zeigen,
  };
}

const same = (a: readonly number[], b: readonly number[]) => a.length === b.length && a.every((x, i) => x === b[i]);
const sorted = (fassungen: readonly Fassung[]) =>
  fassungen.map((_, i) => i).sort((a, b) => (fassungen[a]?.stufe ?? 0) - (fassungen[b]?.stufe ?? 0));

/** einordnen: the step (1–5); fassung: the index of the version; reihe: the indexes from left to right. */
export function check(task: Task, answer: Answer): boolean {
  if (task.modus === "reihe") return Array.isArray(answer) && same(answer, sorted(task.fassungen));
  if (typeof answer !== "number") return false;
  if (task.modus === "fassung") return task.stufen.includes(task.fassungen[answer]?.stufe ?? 0);
  return task.stufen.includes(answer);
}

export function solution(task: Task): Answer {
  if (task.modus === "reihe") return sorted(task.fassungen);
  const stufe = task.stufen[0] ?? 1;
  if (task.modus === "fassung") return task.fassungen.findIndex((f) => f.stufe === stufe);
  return stufe;
}

export function wrong(task: Task): Answer {
  if (task.modus === "reihe") return sorted(task.fassungen).reverse();
  if (task.modus === "fassung") return task.fassungen.findIndex((f) => !task.stufen.includes(f.stufe));
  return [1, 2, 3, 4, 5].find((n) => !task.stufen.includes(n)) ?? 1;
}

export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  if (task.modus === "reihe") {
    if (!Array.isArray(answer)) return undefined;
    const right = sorted(task.fassungen);
    const first = answer.find((index, place) => right[place] !== index);
    const fassung = first === undefined ? undefined : task.fassungen[first];
    return fassung
      ? `${zitat(fassung.text)} steht noch nicht richtig. Achte auf dieses Merkmal: ${fassung.merkmal}`
      : undefined;
  }
  if (typeof answer !== "number") return undefined;
  if (task.modus === "fassung") {
    const fassung = task.fassungen[answer];
    return fassung ? `Diese Fassung gehört auf eine andere Stufe. ${fassung.merkmal}` : undefined;
  }
  return `Die Stufe passt noch nicht zu den Merkmalen. ${task.tipp ?? task.merkmal} Vergleiche noch einmal: Wie nah ist die Äußerung an „${props.links}“, wie nah an „${props.rechts}“?`;
}

const stepName = (n: number, props: Props) => `Stufe ${n} (${props.stufen[n - 1] ?? ""})`;

export function asText(answer: Answer, task: Task, props: Props, _lang?: string): string {
  if (Array.isArray(answer)) return answer.map((i) => zitat(task.fassungen[i]?.text ?? "")).join(", ");
  if (task.modus === "fassung") return zitat(task.fassungen[answer]?.text ?? "");
  return stepName(answer, props);
}

export function describe(task: Task, props: Props, lang: string): { task: string; solution: string } {
  const scale = `Regler von „${props.links}“ (Stufe 1) bis „${props.rechts}“ (Stufe 5).`;
  const list = task.zeigen.map((i) => `- ${task.fassungen[i]?.text ?? ""}`).join("\n");
  const answer = asText(solution(task), task, props, lang);
  if (task.modus === "einordnen")
    return {
      task: `${scale} Auf welche Stufe gehört diese Äußerung?\n\n${zitat(task.text)}`,
      solution: `${answer}. ${task.merkmal}`,
    };
  if (task.modus === "fassung")
    return {
      task: `${scale} ${task.text} Welche Fassung gehört auf ${stepName(task.stufen[0] ?? 1, props)}?\n\n${list}`,
      solution: `${answer} ${task.merkmal}`,
    };
  return {
    task: `${scale} ${task.text} Ordne von „${props.links}“ nach „${props.rechts}“.\n\n${list}`,
    solution: answer,
  };
}

export const about = {
  task: "Ein Regler mit zwei Polen und fünf Stufen. Das Kind ordnet eine Äußerung einer Stufe zu, wählt die Fassung zu einer Stufe oder ordnet drei Äußerungen vom linken zum rechten Pol.",
  answer: "Die Stufe, die Fassung oder die Reihenfolge.",
  correct: "Richtig, wenn die Stufe zu den Merkmalen der Äußerung passt.",
  mistakes: ["Eine Stufe, die nicht zu den sichtbaren Merkmalen passt."],
};
