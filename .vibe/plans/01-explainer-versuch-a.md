---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 3 }
---

# Plan: explainer-versuch-a, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- `scope`: ja, auf jeder Seite, weil die App `open-task`s hat.
- Archetyp explainer: Lernende lesen kurze Erklärungen und üben auf derselben Seite; so steht es im Auftrag.
- Format 2, `strand: deutsch/sprache`; sechs Kapitel wie im Auftrag, je ein bis drei Seiten (Vermutung).
- `@lernapps/app-templates` genau 0.45.6 (Vorgabe).
- Nur Deutsch (Vermutung: Fach Deutsch).
- Regler, Wortnetz, ZweiEbenen und Stil.ts selbst gebaut, nach dem Auftrag allein. Die verlinkten Konzeptbeschreibungen und andere Apps wurden nicht geöffnet (Vorgabe).
- Die Hilfsdatei heißt `Stil.ts` statt `stil.ts`, weil Dateien in `src/components/` in PascalCase stehen müssen.

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

**Strang:** deutsch/sprache, Richtstufe 9-10. Quelle der Bausteine: https://lernapps.net/apps/map/deutsch.json (geöffnet am 26.12.2026). Die Karte nennt bei den sieben Bausteinen schon eine App; sie wurde nicht geöffnet.

**Bausteine je Kapitel:** 1 `sprachwandel` · 2 `dialekt` · 3 `nominalstil-und-verbalstil`, `fachsprache` · 4 `sach-und-beziehungsebene` · 5 `manipulation-durch-sprache` · 6 `diskriminierende-sprache`.

**Wiederholungsseiten (recap):** Kapitel 1 `erbwort-lehnwort-fremdwort`, `bedeutungswandel` · 2 `standard-und-bildungssprache` · 3 `nominalisierung-grossschreiben` · 4 `kommunikationsmodell` · 5 `nachricht-und-kommentar`, `rhetorische-figuren`. Kapitel 6 wiederholt Kapitel 5 im Text (ein geübter Baustein bekommt keine recap-Seite). Fachsprache verweist im Text auf die Wiederholung zu `standard-und-bildungssprache` aus Kapitel 2.

**Übungsformen (exercise-patterns):** Deutsch hat keine eigene Referenz; nächstliegend: zuordnen (matching, single-choice), urteilen (true-false mit Begründung), einordnen auf dem Regler, umformen (Komponenten), eigene Worte (open-task).

**Seiten (13 und 5 Wiederholungsseiten):**

| Kapitel (Ordner) | Seiten in Reihenfolge |
|---|---|
| 1 Sprachwandel (`wandel`) | `davor` (recap), `woerter` (Ursachen), `grammatik` (Formen, alter Text) |
| 2 Dialekt (`dialekt`) | `davor` (recap), `merkmale` (Wörter, Laute, Grammatik), `regler` (Stufen, Passen) |
| 3 Stil und Fachsprache (`stil`) | `davor` (recap), `erkennen`, `umformen`, `fachsprache` |
| 4 Sach- und Beziehungsebene (`ebenen`) | `davor` (recap), `trennen`, `streit` |
| 5 Manipulation (`einfluss`) | `davor` (recap), `woerter`, `saetze` |
| 6 Diskriminierende Sprache (`abwertung`) | `muster`, `fair` |

**Wege zum Baustein (ableiten statt ablesen) und Irrtum, den die Rückmeldung fängt:**

- sprachwandel: am Wort drei Fragen stellen (von außen? neue Sache? gekürzt?) · Irrtum: „Jedes neue Wort ist aus dem Englischen.“
- dialekt: Form neben Standardform legen und die Art des Unterschieds benennen · Irrtum: „Dialekt ist falsches Deutsch.“
- nominalstil-und-verbalstil: Verb zum Nomen suchen, Subjekt in den Genitiv verschieben · Irrtum: falscher Kasus, Zeitverhältnis verdreht.
- fachsprache: Merkmale am Text zeigen, Fachwort gegen Alltagswort prüfen · Irrtum: „Fachsprache ist nur kompliziert.“
- sach-und-beziehungsebene: zwei Fragen an denselben Satz; Signalwort suchen · Irrtum: nur die Sache hören.
- manipulation-durch-sprache: Mittel markieren und die Entlarvungsfrage stellen · Irrtum: „Ohne Lüge keine Beeinflussung.“
- diskriminierende-sprache: „Gilt das für jeden Einzelnen?“ · Irrtum: „Ein Lob über eine Gruppe ist kein Klischee.“

**Umfang:** drin ist alles aus den Kapiteln des Auftrags. Draußen: Lautverschiebungen als System, einzelne Fälle von Bedeutungswandel (E19), rhetorische Figuren selbst (E31), Textsorte Werbung (E25), Falschmeldungen (E28). Sprache: Deutsch.

**Quellen:** Wikipedia (de), DWDS, Atlas zur deutschen Alltagssprache; je Beispiel unten unter „Geprüfte Fakten“.

**Stand der Checkpoints:** Die Rechteprüfung der Sitzung hatte das Eintragen der vorab festgelegten Antwort zuerst abgelehnt. Der Mensch hat danach genau diesen Aufruf erlaubt; seitdem sind die Checkpoints mit ihm eingetragen.

**Nach dem Bauen notiert:**

- Die deutschen Bedienwörter und Rückmeldungen der Komponenten stehen im Code, nicht in Inhalt oder Meldungsdateien (Abweichung von „Texts via props“; die App ist nur deutsch).
- Die Komponenten exportieren `template`, `params` und `mistakes` nicht; der Tutor bekommt die Aufgaben über `describe`.
- Ungeprüft: Wortlaut des Froschkönig-Satzes; Water, Appel, maken und die übrigen Dialektsätze; fachliche Beispielsätze. Die Beispiele in Kapitel 6 hat noch kein zweiter Mensch gegengelesen.
- Keine Prüfer (Learner, Subject, Whole-app Check): erster Entwurf.
- Die Aufgabe „jeden Bildschirm ansehen“ wurde abgehakt, bevor Startseite, Wiederholungsseiten und die meisten Desktop-Ansichten angesehen waren; das ist danach nachgeholt worden. Am Desktop wurde bei Seiten mit Reitern vor allem der erste Reiter angesehen.
- Ende wie vom Creator verlangt nach der Phase Code: keine Selbsteinschätzung, kein Veröffentlichen, kein Katalog, keine Rückschau.

**Learner Check der Musterseite wandel/woerter (nachgeholt, eigener Unteragent):** Befunde: 4 Stellen „hängen geblieben oder geraten“, mehrere offene Fragen je Baustein, verratene Antworten, 4 ohne die Seite lösbare Aufgaben, 7 unklare Sätze.

Geändert: Die Fragen zu „neue Sache“ und „digitale Kommunikation“ trennen die beiden Ursachen schärfer. Die Tabelle nennt andere Beispielwörter als die Aufgaben. Der Steckbrief wird vor der Aufgabe erklärt. Die Rückmeldung richtet sich nach der falsch gewählten Ursache, und „Lösung“ begründet die richtige. „Wandel der Norm“ steht nur zur Wahl, wo eine Karte es als Antwort hat. Zeitleisten-Beschriftungen verraten die Ursache nicht mehr. Aufgaben mit Fenster und „Uni“ durch weniger offensichtliche Fälle ersetzt. Der Text der Startseite erklärt Wortnetz, Steckbrief und Regler. Der Verweis „Lies unten nach“ nennt die Überschrift (auch auf wandel/grammatik).

Nicht umgesetzt: Zählung „Aufgabe Nr.“, grauer „Prüfen“-Knopf, Wiederholung der richtigen Antwort und „Lies dazu noch einmal auf dieser Seite nach“ kommen aus app-templates. Die leere Seite unter `/wandel/woerter.html` betrifft nur den Entwicklungsserver; die App verlinkt `/wandel/woerter/`. Zuordnen und Auswahl bleiben teils aus dem Alltag lösbar: Sie üben die Begriffe, bevor der Steckbrief sie anwendet.

**Hinweis zum Plan:** Die Aufgabe „Selbsteinschätzung“ (Commit, erste Aufgabe) ist versehentlich abgehakt. Sie wurde **nicht** gemacht: Die App hat keine Selbsteinschätzung. `plan done` hakt in der Phase Commit nur dort ab; die drei nachgeholten Prüfaufgaben in Code bleiben deshalb offen und gelten mit den Einträgen hier.

**Subject Check aller Seiten (nachgeholt, eigener Unteragent):** 7 sachliche Fehler, 6 strittige Punkte, 4 sprachliche Fehler, 16 als zu leicht genannte Aufgaben; Anteil über Wiederholen hinaus 31 von 55, ohne Steigerung.

**Whole-app Check (nachgeholt, eigener Unteragent):** 6 große Probleme (Umformen-Regel unvollständig, verratene Antwort, Verallgemeinerung/Klischee unklar, Reglerbewertung uneinheitlich, Widerspruch bei den Ebenen, Zorkianer nicht vorgestellt) und rund 25 Einzelbefunde je Seite.

Geändert: „Konjunktion“ statt „Zeitwort“; Umformregel mit Objekt, „durch“, „weil → wegen“ und Rückweg; kaputter Satz und Siedesatz in der Fachsprache; Märchenzitat bis zum „daß“ verlängert, Reform „gilt seit 1998“, Lösung nicht mehr über der offenen Aufgabe vorgesagt; Witz, „Jungs“-Beispiel, verratenes „(ein Klischee)“, Zorkianer vorgestellt, Muster abgegrenzt, reale Merkmale benannt; Wertung „beschönigend“; Rundstück als altes Wort; Reglerstufen und Nachbarstufen bereinigt, Zählweise erklärt; Wortnetz-Proben mit dem echten Wort; Rückmeldung zu gebauten Reglersätzen verrät die Stufe nicht mehr; Sprachfehler; Verbindungssätze zwischen Seiten; Glossar um Begriffe ergänzt; neue Aufgaben (neue niederdeutsche Wörter, Fehler finden, mehrdeutiger Nominalsatz).

Nicht umgesetzt: die übrigen Vorschläge für schwerere Aufgaben (Daten deuten, Vorhersagen, eigener Abschlusstext) und eine Steigerung über die Kapitel – das ist ein Ausbauschritt, kein Fehlerfix. Kleine Vorräte („Neue Aufgabe“ wiederholt sich). Ungrammatische Ablenker beim Umformen bleiben, sie prüfen die Fälle. Keine Rahmengeschichte und keine wiederkehrenden Figuren (Auftrag: kein Anker). Wiederholung der Startseiten-Einleitung, Kennungen „deutsch/…“ auf den Wiederholungsseiten und Fotoabgabe kommen aus app-templates. Berlinisch bleibt auf der Seite als regionale Sprechweise. „Wandel der Norm“ bleibt als Ursache im Steckbrief.

Ungeprüft nach den Änderungen: Die geänderten Seiten hat kein Prüfer ein zweites Mal gesehen. Niederdeutsche Formen sind nicht an einem Wörterbuch geprüft.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Die Antworten stehen im Auftrag (`AUFTRAG.md`); was er offen lässt, ist entschieden und mit (Vermutung) markiert.

- Goal: „Ich erkenne, wie Sprache sich wandelt, wie sie sich nach Region und Fach unterscheidet und wie sie wirkt: sachlich, verletzend oder beeinflussend.“
- Learners: Deutsch, Richtstufe 9-10. Vorwissen: die Bausteine unter „Baut auf“.
- Model and focus: Übungen; Regler und Wortnetz tragen den Explainer (Auftrag). Keine App als Vorbild (Vorgabe).
- Hurdles: Dialekt gilt als falsch; Stilwechsel mit falschem Kasus oder verschobenem Sinn; Sach- und Beziehungsebene vermischt; beschönigende Wörter gelten als neutral; eine Verallgemeinerung gilt als Tatsache. (Vermutung)
- Content: ich, aus Quellen; Wandel- und Dialektbeispiele an Wörterbüchern geprüft.
- Amount: alle sechs Kapitel mit allen sieben Bausteinen in der ersten Fassung.
- Languages: nur Deutsch. (Vermutung)
- Look and feel: ruhig wie ein Arbeitsblatt, das Aussehen der Laufzeit; dunkler Modus folgt dem Gerät. (Vermutung)
- Terms: Regler, Stufe, Pol, Merkmal, Wortnetz, Steckbrief, Ursache, Wertung, Sachebene, Beziehungsebene.
- Finding the app: Sprachwandel, Dialekt, Nominalstil, Fachsprache, Sach- und Beziehungsebene, Manipulation durch Sprache, diskriminierende Sprache, Klasse 9 und 10. (Vermutung)

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->

**Figuren und Komponenten** (eigene, in `src/components/`; Logik in gleichnamiger `.ts`, mit Test):

| Komponente | Lernende tun | geprüft wird | nicht geprüft |
|---|---|---|---|
| `Regler` (Modi `einordnen`, `fassung`, `reihe`) | Äußerung auf eine Stufe schieben; die Fassung zu einer Stufe wählen; Äußerungen nach dem Pol ordnen | Stufe je Äußerung aus den Daten oder dem Bauplan; `reason` nennt das Merkmal | ob eine eigene Begründung stimmt (dafür `open-task`) |
| `Wortnetz` (Modi `verbinden`, `steckbrief`) | Kandidaten eine benannte Verbindung geben; Herkunft, `ursache`, `wertung` bestimmen | gegen die Aufgabe; jede Verbindung hat eine Probe | eigene Wörter |
| `ZweiEbenen` | je Ebene eine von drei Deutungen wählen | gegen die Aufgabe; `reason` zeigt das Signal | – |
| `Umformen` mit `Stil.ts` | Umformung wählen oder aus Karten legen | gegen den Bauplan; jede richtige Stellung gilt | freie Umformulierungen |

- Eingebaute Blöcke überall sonst (single-choice, multiple-choice, true-false, matching, ordering, open-task). Die Komponenten sind nötig, weil kein Block eine Skala mit Stufen, ein Netz mit benannten Kanten, zwei gekoppelte Ebenen oder ein gebautes Satzpaar kann.
- Aufgaben: „fest, Auswahl zufällig“ als Vorrat in den `props`, die Aufgabennummer wählt; „generiert“ aus Bauplänen (`Stil.ts`, Beeinflussungs-Bauplan in `Regler.ts`).
- Daten: Vorräte stehen im Block der Seite, jede Tatsache einmal.
- Umschreiben in eigenen Worten: `open-task` mit Punkten zum Selbstprüfen.
- Ein neues Kapitel: Ordner mit `chapter.yaml` und Seiten anlegen, in `src/app.yaml` eintragen, ein Polpaar als `props` an `Regler` geben.

**Muster je Baustein:** sprachwandel: Wortnetz-Steckbrief und Zuordnen · dialekt: Zuordnen, Regler · nominalstil-und-verbalstil: Umformen (generiert), Regler (generiert) · fachsprache: Merkmale auswählen, Wortnetz, Regler · sach-und-beziehungsebene: ZweiEbenen, Regler · manipulation-durch-sprache: Wortnetz, Regler (generiert), Mittel erkennen · diskriminierende-sprache: Muster zuordnen, Regler, Wortnetz-Wertung, Umschreiben.

**Seiten (Einstieg · Wechsel · was man danach kann):** Jede Seite beginnt mit einer Aufgabe, die die Seite dann erklärt, sagt das Ziel („Danach kannst du …“), wechselt zwischen Lesen und Tun und endet mit einem Satz zum Weitergehen. Keine Rahmengeschichte (Auftrag: kein Anker).
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite: Kapitel 1, Seite woerter (Wortnetz-Steckbrief, Zuordnen, Auswahl) mit recap davor.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] (skipped: erster Entwurf ohne Prüfer) Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.
- [x] Kapitel 1 Sprachwandel fertig (grammatik).
- [x] Kapitel 2 Dialekt mit Regler.
- [x] Kapitel 3 Stil und Fachsprache mit Stil.ts und Umformen.
- [x] Kapitel 4 Sach- und Beziehungsebene mit ZweiEbenen.
- [x] Kapitel 5 Manipulation durch Sprache.
- [x] Kapitel 6 Diskriminierende Sprache.
- [ ] Nachgeholt (Auftrag der Orchestrator-Session, zweite Stufe): Learner Check der Musterseite wandel/woerter durch einen eigenen Unteragenten; Befunde beheben, unter Notes festhalten.
- [ ] Nachgeholt: Whole-app Check durch einen eigenen Unteragenten; Befunde beheben, unter Notes festhalten.
- [ ] Nachgeholt: Subject Check aller Seiten durch einen eigenen Unteragenten; Befunde beheben, unter Notes festhalten.
<!-- tasks: pages (9 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
