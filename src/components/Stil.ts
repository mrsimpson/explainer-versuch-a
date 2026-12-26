// The building plans of sentence pairs in verbal and nominal style (stil.ts of the brief; PascalCase because files in
// src/components/ must be). Verbs stand with their noun, its gender and genitive; a plan has a subject, such a verb,
// an addition, a time relation and a main clause in both styles. Every form is written out, so nothing is derived
// by a rule that could fail.

export interface Pair {
  verb: string;
  noun: string;
  gender: "f" | "m";
  /** The genitive of the noun with its article, after "während". */
  genitive: string;
}

export const PAIRS = {
  landen: { verb: "landen", noun: "Landung", gender: "f", genitive: "der Landung" },
  ankommen: { verb: "ankommen", noun: "Ankunft", gender: "f", genitive: "der Ankunft" },
  entscheiden: { verb: "entscheiden", noun: "Entscheidung", gender: "f", genitive: "der Entscheidung" },
  beginnen: { verb: "beginnen", noun: "Beginn", gender: "m", genitive: "des Beginns" },
} as const satisfies Record<string, Pair>;

export type Time = "nach" | "vor" | "waehrend";

export interface Plan {
  pair: keyof typeof PAIRS;
  time: Time;
  /** The subject of the clause in the nominative, in the genitive, and in a case that is wrong after the noun. */
  subject: string;
  genitive: string;
  wrongCase: string;
  /** The subject in a case that is wrong in the subordinate clause. */
  wrongSubject: string;
  /** "auf dem Dach"; may be empty. */
  addition: string;
  /** The verb of the subordinate clause: past perfect after "nachdem", past tense otherwise. */
  form: string;
  /** The verb as it needs to be after the other time word (for the option with the wrong time). */
  otherForm: string;
  /** The verb in the present, for the reason ("der Kühlschrank landet"). */
  present: string;
  /** The main clause after the first part, in verbal and in nominal style, and each with its roles swapped. */
  verbal: string;
  nominal: string;
  verbalShifted: string;
  nominalShifted: string;
  /** The nominal main clause as a first part of a sentence, for the second word order. */
  nominalSubject: string;
  nominalVerb: string;
}

export const PLANS: readonly Plan[] = [
  {
    pair: "landen",
    time: "nach",
    subject: "der Kühlschrank",
    genitive: "des Kühlschranks",
    wrongCase: "dem Kühlschrank",
    wrongSubject: "den Kühlschrank",
    addition: "auf dem Dach",
    form: "gelandet war",
    otherForm: "landete",
    present: "landet",
    verbal: "begrüßten ihn die Möwen",
    nominal: "erfolgte die Begrüßung durch die Möwen",
    verbalShifted: "begrüßte er die Möwen",
    nominalShifted: "erfolgte die Begrüßung der Möwen",
    nominalSubject: "die Begrüßung durch die Möwen",
    nominalVerb: "erfolgte",
  },
  {
    pair: "ankommen",
    time: "nach",
    subject: "der Zug",
    genitive: "des Zuges",
    wrongCase: "den Zug",
    wrongSubject: "den Zug",
    addition: "in Köln",
    form: "angekommen war",
    otherForm: "ankam",
    present: "kommt an",
    verbal: "kontrollierte die Technikerin die Türen",
    nominal: "erfolgte die Kontrolle der Türen durch die Technikerin",
    verbalShifted: "kontrollierte jemand die Technikerin",
    nominalShifted: "erfolgte die Kontrolle der Technikerin",
    nominalSubject: "die Kontrolle der Türen durch die Technikerin",
    nominalVerb: "erfolgte",
  },
  {
    pair: "entscheiden",
    time: "vor",
    subject: "die Jury",
    genitive: "der Jury",
    wrongCase: "die Jury",
    wrongSubject: "der Jury",
    addition: "",
    form: "entschied",
    otherForm: "entschieden hatte",
    present: "entscheidet",
    verbal: "befragte sie die Zeugen",
    nominal: "erfolgte die Befragung der Zeugen durch die Jury",
    verbalShifted: "befragten die Zeugen sie",
    nominalShifted: "erfolgte die Befragung der Jury durch die Zeugen",
    nominalSubject: "die Befragung der Zeugen durch die Jury",
    nominalVerb: "erfolgte",
  },
  {
    pair: "beginnen",
    time: "vor",
    subject: "das Konzert",
    genitive: "des Konzerts",
    wrongCase: "dem Konzert",
    wrongSubject: "dem Konzert",
    addition: "",
    form: "begann",
    otherForm: "begonnen hatte",
    present: "beginnt",
    verbal: "prüfte ein Techniker die Mikrofone",
    nominal: "erfolgte die Prüfung der Mikrofone durch einen Techniker",
    verbalShifted: "prüfte jemand einen Techniker",
    nominalShifted: "erfolgte die Prüfung eines Technikers",
    nominalSubject: "die Prüfung der Mikrofone durch einen Techniker",
    nominalVerb: "erfolgte",
  },
  {
    pair: "landen",
    time: "waehrend",
    subject: "der Ballon",
    genitive: "des Ballons",
    wrongCase: "dem Ballon",
    wrongSubject: "den Ballon",
    addition: "auf der Wiese",
    form: "landete",
    otherForm: "gelandet war",
    present: "landet",
    verbal: "filmten die Kinder ihn",
    nominal: "erfolgte die Aufnahme eines Films durch die Kinder",
    verbalShifted: "filmte er die Kinder",
    nominalShifted: "erfolgte die Aufnahme eines Films über die Kinder",
    nominalSubject: "die Aufnahme eines Films durch die Kinder",
    nominalVerb: "erfolgte",
  },
  {
    pair: "ankommen",
    time: "vor",
    subject: "der Bus",
    genitive: "des Busses",
    wrongCase: "den Bus",
    wrongSubject: "den Bus",
    addition: "an der Schule",
    form: "ankam",
    otherForm: "angekommen war",
    present: "kommt an",
    verbal: "räumte der Hausmeister den Gehweg",
    nominal: "erfolgte die Räumung des Gehwegs durch den Hausmeister",
    verbalShifted: "räumte der Hausmeister seine Wohnung",
    nominalShifted: "erfolgte die Räumung der Wohnung des Hausmeisters",
    nominalSubject: "die Räumung des Gehwegs durch den Hausmeister",
    nominalVerb: "erfolgte",
  },
];

const CONJUNCTION: Record<Time, string> = { nach: "nachdem", vor: "bevor", waehrend: "während" };
const FLIPPED: Record<Time, Time> = { nach: "vor", vor: "nach", waehrend: "nach" };

/** "nach der Landung", "vor dem Beginn", "während des Beginns". */
export function phrase(plan: Plan, time: Time = plan.time): string {
  const pair: Pair = PAIRS[plan.pair];
  if (time === "waehrend") return `während ${pair.genitive}`;
  return `${time} ${pair.gender === "f" ? "der" : "dem"} ${pair.noun}`;
}

const join = (...parts: string[]) => parts.filter(Boolean).join(" ");
const sentence = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;

export interface Variant {
  time?: Time;
  subject?: string;
  main?: string;
}

/** The sentence in verbal style. */
export function verbal(plan: Plan, variant: Variant = {}): string {
  const time = variant.time ?? plan.time;
  const form = time === plan.time ? plan.form : plan.otherForm;
  const clause = join(CONJUNCTION[time], variant.subject ?? plan.subject, plan.addition, form);
  return sentence(`${clause}, ${variant.main ?? plan.verbal}`);
}

/** The sentence in nominal style. */
export function nominal(plan: Plan, variant: Variant = {}): string {
  return sentence(
    join(phrase(plan, variant.time), variant.subject ?? plan.genitive, plan.addition, variant.main ?? plan.nominal),
  );
}

/** One half nominal, the other verbal. */
export function mixed(plan: Plan, first: "nominal" | "verbal"): string {
  if (first === "nominal") return sentence(join(phrase(plan), plan.genitive, plan.addition, plan.verbal));
  const clause = join(CONJUNCTION[plan.time], plan.subject, plan.addition, plan.form);
  return sentence(`${clause}, ${plan.nominal}`);
}

export const flipped = (plan: Plan): Time => FLIPPED[plan.time];

/** The cards of a sentence in the right order, and every order that is a right sentence. */
export function cards(plan: Plan, target: "nominal" | "verbal"): { cards: string[]; right: string[] } {
  if (target === "verbal") {
    const parts = [
      join(CONJUNCTION[plan.time], plan.subject),
      ...(plan.addition ? [plan.addition] : []),
      `${plan.form},`,
      plan.verbal,
    ];
    return { cards: parts, right: [sentence(parts.join(" "))] };
  }
  const front = [phrase(plan), plan.genitive, ...(plan.addition ? [plan.addition] : [])];
  const parts = [...front, plan.nominalVerb, plan.nominalSubject];
  return {
    cards: parts,
    right: [sentence(parts.join(" ")), sentence(join(plan.nominalSubject, plan.nominalVerb, ...front))],
  };
}

/** "Aus ‚der Kühlschrank landet‘ wird ‚die Landung des Kühlschranks‘: …" */
export function explain(plan: Plan, target: "nominal" | "verbal"): string {
  const pair: Pair = PAIRS[plan.pair];
  const article = pair.gender === "f" ? "die" : "der";
  const clause = `‚${plan.subject} ${plan.present}‘`;
  const group = `‚${article} ${pair.noun} ${plan.genitive}‘`;
  return target === "nominal"
    ? `Aus ${clause} wird ${group}: Aus dem Verb „${pair.verb}“ wird das Nomen „${pair.noun}“, und das Subjekt steht jetzt im Genitiv.`
    : `Aus ${group} wird ${clause}: Aus dem Nomen „${pair.noun}“ wird das Verb „${pair.verb}“, und der Genitiv wird wieder zum Subjekt.`;
}
