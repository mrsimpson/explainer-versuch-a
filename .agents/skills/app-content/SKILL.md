---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Fach Deutsch, Richtstufe 9-10, Deutschland. Kein Lehrplan: Reihenfolge und Kompetenzen folgen der Lernlandkarte
(`https://lernapps.net/apps/map/deutsch.json`), Strang `deutsch/sprache`. Grundlage ist der Bauauftrag `AUFTRAG.md`.

## Competencies

| Kapitel (Ordner) | Baustein | Seiten |
|---|---|---|
| wandel | `sprachwandel`: Ich kann Gründe für Sprachwandel nennen und an Beispielen erklären. | `woerter`, `grammatik` |
| dialekt | `dialekt`: Ich kann Merkmale eines Dialekts beschreiben und mit der Standardsprache vergleichen. | `merkmale`, `regler` |
| stil | `nominalstil-und-verbalstil`: Ich kann beide Stile unterscheiden und Sätze umformen. | `erkennen`, `umformen` |
| stil | `fachsprache`: Ich kann Merkmale einer Fachsprache in Wortschatz und Satzbau beschreiben. | `fachsprache` |
| ebenen | `sach-und-beziehungsebene`: Ich kann beide Ebenen unterscheiden und Störungen erklären. | `trennen`, `streit` |
| einfluss | `manipulation-durch-sprache`: Ich kann Mittel der Beeinflussung erkennen. | `woerter`, `saetze` |
| abwertung | `diskriminierende-sprache`: Ich kann diskriminierenden Sprachgebrauch und Klischees erkennen und vermeiden. | `muster`, `fair` |

Wiederholungsseite `davor` in wandel (erbwort-lehnwort-fremdwort, bedeutungswandel), dialekt (standard-und-bildungssprache),
stil (nominalisierung-grossschreiben), ebenen (kommunikationsmodell), einfluss (nachricht-und-kommentar,
rhetorische-figuren). Kapitel abwertung verweist im Text auf Kapitel einfluss.

## Content structure

Seite: Einstieg (`self-test`, eine Vermutung) · `ziel` („Danach kannst du …“) · ein oder mehrere Abschnitte, die
erklären (Tabelle, Beispiel, Merke) · `uebung` mit mindestens vier Aufgaben, mindestens eine davon ein eingebauter
Block; die letzte ist oft ein `open-task`. Jede Seite hat `scope`. Keine Rahmengeschichte.

## Terminology

Anrede „du“. Feste Wörter: Regler, Pol, Stufe, Merkmal, Wortnetz, Steckbrief, Ursache, Wertung, Sachebene,
Beziehungsebene, Nominalstil, Verbalstil, Standardsprache, Umgangssprache, Dialekt, Mittel der Beeinflussung.
Ursachen (genau diese fünf): Sprachkontakt, neue Sache oder Technik, Sprachökonomie, digitale Kommunikation, Wandel der
Norm. Wertung: aufwertend, beschönigend, neutral, abwertend. Kein Dialekt wird als falsch oder lustig vorgeführt.

## Exercise patterns

| Muster | Baustein | Form |
|---|---|---|
| Regler einordnen / fassung / reihe | dialekt, stil, ebenen, einfluss, abwertung | `vue-component: Regler`; `aufgaben` fest (Nummer wählt), Stufen 1-5, `auch` für vertretbare Nachbarstufen |
| Regler aus Bauplan | nominalstil (`bauplan: stil`), manipulation (`bauplan: einfluss` mit `aussagen`) | `Regler.ts` und `Stil.ts`; Gewicht je Mittel: beschönigendes Wort, Schlagwort, Verallgemeinerung 1, suggestive und rhetorische Frage 2; Stufe = 1 + Summe, höchstens 5 |
| Wortnetz verbinden / steckbrief | sprachwandel, fachsprache, manipulation, abwertung | `vue-component: Wortnetz`; jede Verbindung hat eine Probe |
| ZweiEbenen | sach-und-beziehungsebene | `vue-component: ZweiEbenen`, je Ebene drei Deutungen |
| Umformen auswahl / karten | nominalstil | `vue-component: Umformen`, Baupläne in `Stil.ts`, alle Formen ausgeschrieben |
| Zuordnen, Auswahl, Richtig-falsch | alle | eingebaute Blöcke |
| Umschreiben, Erklären | alle | `open-task` mit Punkten zum Selbstprüfen |

Beispiele mit Aufgabennummer (`seed: 1`) gehören zum ersten Eintrag des Vorrats: Wer den ersten Eintrag ändert, passt
die `examples` an.

Vorrat je Aufgabe: meist 2 bis 8 Einträge; „Neue Aufgabe“ geht ihn der Reihe nach durch. Hilfsmodul `Zufall.ts`
(Reihenfolge aus der Aufgabennummer). Die Komponenten tragen ihre deutschen Bedienwörter selbst, nicht in den `props`.

Steckbrief: Jeder Eintrag mit `ursache` hat einen `grund` (erscheint unter „Lösung“). Die Rückmeldung richtet sich nach der
falsch gewählten Ursache. „Wandel der Norm“ steht nur zur Wahl, wo ein Eintrag der Karte sie hat.

## Figures

Keine Bilder. Der Regler und das Wortnetz sind die Darstellungen; Farben nur aus den Variablen der Seite, jede Aussage
auch als Text.

## Sources

- Lernlandkarte Deutsch (Bausteine).
- DWDS (dwds.de): Fenster, chillen, Smartphone, Kita, Akku, googeln, liken, backen, melken, wegen, Semmel, Schrippe,
  Weck, Rundstück, Preisanpassung, Nullwachstum, freisetzen. Geprüft am 26.12.2026.
- Wikipedia: Brötchen (Regionen), Artikel (Artikel vor Namen im Süden).
- Froschkönig (7. Auflage 1857): Satzanfang an Wikisource geprüft. Rechtschreibreform: beschlossen 1996, gültig seit 1998 (Wikipedia).
- Water, Appel, maken, Tied, Pann, slapen, „Rundstücken halen“, „Wat maakst du?“, „ick“, „zwee“: nicht an einer eigenen Quelle geprüft.
- Fachliche Sätze (Masse, Siedepunkt, Myokardinfarkt): Schulwissen, nicht an einer Quelle geprüft.
- Alle Gruppen in Kapitel abwertung sind erfunden. Die Beispiele hat noch kein zweiter Mensch gegengelesen.

## Adding a chapter or round

1. Baustein in der Karte prüfen. 2. Ordner mit `chapter.yaml` und Seiten anlegen, in `src/app.yaml` eintragen.
3. Ein neues Polpaar als `props` an `Regler` geben. 4. Fakten nachschlagen, hier eintragen. 5. `npx vp build`,
`npx --no -- lernapps check`, Seiten ansehen. 6. Commit.

## Rules learned from mistakes

- Ein Export `show` in der Logik einer Komponente verlangt auch `template`, `params` und `mistakes`; deshalb heißt er `asText`.
- Beispieltabellen nennen andere Wörter als die Aufgaben darunter; Beschriftungen (Zeitleiste) verraten die Antwort nicht.
- Reglerstufen heißen an den Rändern „fast nur …“, wenn eine andere Aufgabe lehrt, dass es das Reine nicht gibt.
- Rückmeldung nach falscher Antwort sagt, worauf man achten soll, nicht die Lösung. Nachbarstufen (`auch`) sparsam und erklärbar.
- Jeder Fachbegriff, den eine Seite verwendet, bekommt einen `definition`-Block (daraus entsteht das Glossar).
- Erfundene Gruppen werden beim ersten Auftreten vorgestellt; reale Gruppen (auch „Jungs“) stehen in keinem abwertenden Beispiel.
- Typen der `props` als ausgeschriebene Literale, nicht aus `typeof LISTE[number]` abgeleitet.
