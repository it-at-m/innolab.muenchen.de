---
title: Beispielprojekt
description: Diese Projektseite zeigt, wie Vorhaben im InnoLab dokumentiert werden.
uebersicht: false
---

# Beispielprojekt <Badge type="warning" text="In Arbeit" />

Diese Seite dient als Vorlage für neue Projekte.

**Zeitraum:** 2026
**Partner:** InnoLab München

## Ausgangslage

Beschreibe hier kurz und konkret das Problem, das ihr lösen möchtet. Wer ist
betroffen und woran merkt man, dass eine neue Lösung gebraucht wird?

## Unser Ansatz

Erkläre, welchen Ansatz ihr ausprobiert habt, mit wem ihr gearbeitet habt und
welche Annahmen ihr testen wolltet.

## Was wir gelernt haben

Dokumentiere Ergebnisse und Erkenntnisse. Auch verworfene Ansätze und offene
Fragen sind wertvoll.

## Nächste Schritte

Halte fest, wie es weitergeht und wo andere Teams anknüpfen können.

## Projektstatus

Der aktuelle Stand wird als Badge hinter der Überschrift angezeigt.
In der [Projektübersicht](./index.md) kommt er aus dem Feld `status` im Frontmatter:

| Status        | Frontmatter             | Badge                                       |
| ------------- | ----------------------- | ------------------------------------------- |
| In Arbeit     | `status: in-arbeit`     | `<Badge type="warning" text="In Arbeit" />` |
| Abgeschlossen | `status: abgeschlossen` | `<Badge type="tip" text="Abgeschlossen" />` |

## Frontmatter für neue Projekte

Die [Projektübersicht](./index.md) wird automatisch aus dem Frontmatter aller Seiten in `projekte/` erzeugt.
Ein neues Projekt muss dort also nicht von Hand eingetragen werden.

```yaml
---
title: Name des Projekts
description: Eine kurze Zusammenfassung für Suchmaschinen, Seitenvorschau und Projektkarte.
status: in-arbeit # oder: abgeschlossen
partner: Name des Referats oder der Organisation # optional
zeitraum: 2026 # optional
themen: # optional, steuert den Themenfilter
  - Mobilität
  - Offene Daten
bild: /images/projektname_vorschau.jpg # optional, sonst wird ein Muster erzeugt
---
```

`title`, `description` und `status` sind Pflicht.
Fehlen sie, bricht der Build mit einer Fehlermeldung ab.
Seiten, die nicht in der Übersicht erscheinen sollen (wie diese Vorlage), bekommen `uebersicht: false`.
