// The logic of ZweiEbenen.vue: an utterance in a situation, and for each level the reading that fits.
import { order, pick } from "./Zufall.ts";

export interface Deutung {
  text: string;
  richtig?: boolean;
}

export interface Fall {
  situation: string;
  aeusserung: string;
  sache: Deutung[];
  beziehung: Deutung[];
  /** What carries the level of the relationship. */
  signal: string;
}

export interface Props {
  faelle: Fall[];
}

export interface Task extends Fall {
  sacheZeigen: number[];
  beziehungZeigen: number[];
}

export interface Answer {
  sache: number;
  beziehung: number;
}

export function generate(seed: number, props: Props): Task {
  const fall = pick(props.faelle, seed);
  return {
    ...fall,
    sacheZeigen: order(fall.sache.length, seed),
    beziehungZeigen: order(fall.beziehung.length, seed + 1),
  };
}

const right = (list: readonly Deutung[]) => list.findIndex((d) => d.richtig);

export function check(task: Task, answer: Answer): boolean {
  return answer.sache === right(task.sache) && answer.beziehung === right(task.beziehung);
}

export function solution(task: Task): Answer {
  return { sache: right(task.sache), beziehung: right(task.beziehung) };
}

export function wrong(task: Task): Answer {
  return { sache: (right(task.sache) + 1) % task.sache.length, beziehung: right(task.beziehung) };
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const level = answer.sache !== right(task.sache) ? "Sachebene" : "Beziehungsebene";
  return `Die ${level} passt noch nicht. Was sagt der Satz über die Sache? Was sagt er darüber, wie die beiden zueinander stehen? Das Signal: ${task.signal}`;
}

export function asText(answer: Answer, task: Task): string {
  return `Sachebene: ${task.sache[answer.sache]?.text ?? ""} Beziehungsebene: ${task.beziehung[answer.beziehung]?.text ?? ""}`;
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const list = (items: readonly Deutung[], zeigen: readonly number[]) =>
    zeigen.map((i) => `- ${items[i]?.text ?? ""}`).join("\n");
  return {
    task: `${task.situation} Jemand sagt: „${task.aeusserung}“\n\nWelche Deutung passt zur Sachebene?\n\n${list(task.sache, task.sacheZeigen)}\n\nWelche passt zur Beziehungsebene?\n\n${list(task.beziehung, task.beziehungZeigen)}`,
    solution: `${asText(solution(task), task)} Signal: ${task.signal}`,
  };
}

export const about = {
  task: "Eine Äußerung in einer Situation. Das Kind wählt für die Sachebene und für die Beziehungsebene je eine Deutung.",
  answer: "Zwei Deutungen.",
  correct:
    "Richtig, wenn die Sachebene nur die Sache nennt und die Beziehungsebene das, was das Signal über das Verhältnis sagt.",
  mistakes: ["Sache und Beziehung vermischt oder eine Deutung, die der Satz nicht hergibt."],
};
