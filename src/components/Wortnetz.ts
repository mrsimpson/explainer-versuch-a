// The logic of Wortnetz.vue: a core word with candidates (mode verbinden: each candidate gets a named connection)
// or with its profile card (mode steckbrief: cause of change and valuation).
import { pick } from "./Zufall.ts";

export const VERBINDUNGEN = ["Synonym", "Gegenwort", "Oberbegriff", "Unterbegriff", "Wortfamilie", "keine"] as const;
export type Verbindung = "Synonym" | "Gegenwort" | "Oberbegriff" | "Unterbegriff" | "Wortfamilie" | "keine";

/** The test each connection has to pass, asked for the word in the middle. */
export function probe(name: Verbindung, wort: string): string {
  const proben: Record<Verbindung, string> = {
    Synonym: `Kann es „${wort}“ im Satz ersetzen, ohne dass sich der Sinn ändert?`,
    Gegenwort: `Dreht es den Sinn von „${wort}“ um?`,
    Oberbegriff: `Ist „${wort}“ eine Art davon?`,
    Unterbegriff: `Ist es eine Art von „${wort}“?`,
    Wortfamilie: `Steckt derselbe Wortstamm darin wie in „${wort}“?`,
    keine: "Keine der Proben geht auf.",
  };
  return proben[name];
}

export const URSACHEN = [
  "Sprachkontakt",
  "neue Sache oder Technik",
  "Sprachökonomie",
  "digitale Kommunikation",
  "Wandel der Norm",
] as const;
export type Ursache =
  | "Sprachkontakt"
  | "neue Sache oder Technik"
  | "Sprachökonomie"
  | "digitale Kommunikation"
  | "Wandel der Norm";

/** What to check again after choosing this cause by mistake; it must not name the right one. */
const TIPPS: Record<Ursache, string> = {
  Sprachkontakt: "Kommt hier wirklich ein Wort aus einer anderen Sprache, und ist genau das der wichtigste Grund?",
  "neue Sache oder Technik":
    "Benennt das Wort einen Gegenstand, den es vorher nicht gab? Oder eher etwas, das man tut, oder eine alte Sache?",
  Sprachökonomie: "Ist hier wirklich etwas kürzer oder einfacher geworden?",
  "digitale Kommunikation": "Benennt das Wort, was man im Netz oder mit digitalen Diensten tut?",
  "Wandel der Norm":
    "Hat sich nur geändert, was als richtig gilt? Oder ist ein neues Wort oder eine neue Form entstanden?",
};

/** The causes a list of entries offers: the change of a norm only where one of them has it. */
export function ursachen(eintraege: Eintrag[]): Ursache[] {
  const norm = eintraege.some((e) => e.ursache === "Wandel der Norm");
  return URSACHEN.filter((u) => norm || u !== "Wandel der Norm");
}

export const WERTUNGEN = ["aufwertend", "beschönigend", "neutral", "abwertend"] as const;
export type Wertung = "aufwertend" | "beschönigend" | "neutral" | "abwertend";

export interface Kandidat {
  text: string;
  verbindung: Verbindung;
  /** What the test shows for this candidate. */
  probe: string;
}

export interface Station {
  wann: string;
  was: string;
}

export interface Eintrag {
  wort: string;
  satz?: string;
  kandidaten?: Kandidat[];
  herkunft?: string;
  zeit?: Station[];
  ursache?: Ursache;
  wertung?: Wertung;
  /** For wertung: the synonym with another valuation and why this one sounds as it does. */
  grund?: string;
}

export interface Props {
  modus: "verbinden" | "steckbrief";
  eintraege: Eintrag[];
}

export interface Task extends Eintrag {
  modus: Props["modus"];
}

export interface Answer {
  verbindungen?: string[];
  ursache?: string | undefined;
  wertung?: string | undefined;
}

export function generate(seed: number, props: Props): Task {
  return { modus: props.modus, ...pick(props.eintraege, seed) };
}

export function check(task: Task, answer: Answer): boolean {
  if (task.modus === "verbinden") {
    const list = task.kandidaten ?? [];
    return list.every((k, i) => answer.verbindungen?.[i] === k.verbindung);
  }
  return (
    (task.ursache === undefined || answer.ursache === task.ursache) &&
    (task.wertung === undefined || answer.wertung === task.wertung)
  );
}

export function solution(task: Task): Answer {
  if (task.modus === "verbinden") return { verbindungen: (task.kandidaten ?? []).map((k) => k.verbindung) };
  return {
    ...(task.ursache ? { ursache: task.ursache } : {}),
    ...(task.wertung ? { wertung: task.wertung } : {}),
  };
}

export function wrong(task: Task): Answer {
  if (task.modus === "verbinden")
    return { verbindungen: (task.kandidaten ?? []).map((k) => (k.verbindung === "keine" ? "Synonym" : "keine")) };
  return {
    ...(task.ursache ? { ursache: URSACHEN.find((u) => u !== task.ursache) } : {}),
    ...(task.wertung ? { wertung: WERTUNGEN.find((w) => w !== task.wertung) } : {}),
  };
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  if (task.modus === "verbinden") {
    const list = task.kandidaten ?? [];
    const index = list.findIndex((k, i) => answer.verbindungen?.[i] !== k.verbindung);
    const chosen = VERBINDUNGEN.find((v) => v === answer.verbindungen?.[index]);
    const kandidat = list[index];
    if (!kandidat) return undefined;
    const test =
      chosen && chosen !== "keine" ? probe(chosen, task.wort) : "Probiere jede Verbindung mit ihrer Probe aus.";
    return `Prüfe „${kandidat.text}“ noch einmal. ${test}`;
  }
  if (task.ursache !== undefined && answer.ursache !== task.ursache)
    return `Zur Ursache: ${TIPPS[URSACHEN.find((u) => u === answer.ursache) ?? "Sprachkontakt"]}`;
  return `Zur Wertung: ${task.grund ?? "Klingt das Wort gut, schlecht oder nur sachlich?"}`;
}

export function asText(answer: Answer, task: Task): string {
  if (task.modus === "verbinden")
    return (task.kandidaten ?? []).map((k, i) => `${k.text}: ${answer.verbindungen?.[i] ?? "–"}`).join("; ");
  return [answer.ursache ? `Ursache: ${answer.ursache}` : "", answer.wertung ? `Wertung: ${answer.wertung}` : ""]
    .filter(Boolean)
    .join("; ");
}

const card = (task: Task) =>
  [
    task.herkunft ? `Herkunft: ${task.herkunft}` : "",
    ...(task.zeit ?? []).map((s) => `${s.wann}: ${s.was}`),
    task.satz ? `Im Satz: „${task.satz}“` : "",
  ]
    .filter(Boolean)
    .map((line) => `- ${line}`)
    .join("\n");

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  if (task.modus === "verbinden") {
    const words = (task.kandidaten ?? []).map((k) => k.text).join(", ");
    return {
      task: `Wortnetz um „${task.wort}“${task.satz ? ` (im Satz: „${task.satz}“)` : ""}. Wie ist jedes dieser Wörter damit verbunden: Synonym, Gegenwort, Oberbegriff, Unterbegriff, Wortfamilie oder keine Verbindung?\n\n${words}`,
      solution: (task.kandidaten ?? []).map((k) => `- ${k.text}: ${k.verbindung}. ${k.probe}`).join("\n"),
    };
  }
  const asked = [task.ursache ? "die Ursache" : "", task.wertung ? "die Wertung" : ""].filter(Boolean).join(" und ");
  return {
    task: `Steckbrief zu „${task.wort}“. Bestimme ${asked}.\n\n${card(task)}`,
    solution: `${asText(solution(task), task)}.${task.grund ? ` ${task.grund}` : ""}`,
  };
}

export const about = {
  task: "Ein Wortnetz: Das Kind benennt, wie Wörter mit dem Kernwort verbunden sind, oder bestimmt im Steckbrief die Ursache eines Wandels und die Wertung eines Worts.",
  answer: "Je Wort eine Verbindung oder die Felder Ursache und Wertung.",
  correct: "Richtig, wenn jede Verbindung ihre Probe besteht und die Felder zum Wort passen.",
  mistakes: ["Eine Verbindung, deren Probe nicht aufgeht, oder eine Ursache oder Wertung, die nicht passt."],
};
