---
title: Beispielprojekt
description: Diese Projektseite zeigt, wie Vorhaben im InnoLab dokumentiert werden.
status: in-arbeit
uebersicht: false
---

# Beispielprojekt <ProjectStatus />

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

Der aktuelle Stand steht im Feld `status` im Frontmatter.
Von dort übernehmen ihn die [Projektübersicht](./index.md) und das Badge hinter der Überschrift, das ihr mit `<ProjectStatus />` einbindet:

```md
# Name des Projekts <ProjectStatus />
```

| Status        | Frontmatter             | Bedeutung                                                    |
| ------------- | ----------------------- | ------------------------------------------------------------ |
| In Arbeit     | `status: in-arbeit`     | Das Projekt läuft gerade.                                    |
| Abgeschlossen | `status: abgeschlossen` | Das Projekt ist fertig und hat sein Ziel erreicht.           |
| Eingestellt   | `status: eingestellt`   | Das Projekt wurde bewusst beendet, die Erkenntnisse bleiben. |

## Frontmatter für neue Projekte

Die [Projektübersicht](./index.md) wird automatisch aus dem Frontmatter aller Seiten in `projekte/` erzeugt.
Ein neues Projekt muss dort also nicht von Hand eingetragen werden.

```yaml
---
title: Name des Projekts
description: Eine kurze Zusammenfassung für Suchmaschinen, Seitenvorschau und Projektkarte.
status: in-arbeit # oder: abgeschlossen, eingestellt
partner: Name des Referats oder der Organisation # optional
zeitraum: 2026 # optional
themen: # optional, steuert den Themenfilter
  - Mobilität
  - Offene Daten
bild: /images/projektname_vorschau.jpg # optional, sonst wird ein Muster erzeugt
startseite: 1 # optional, Platz unter "Aktuelle Projekte" auf der Startseite
---
```

`title`, `description` und `status` sind Pflicht.
Fehlen sie, bricht der Build mit einer Fehlermeldung ab.
Seiten, die nicht in der Übersicht erscheinen sollen (wie diese Vorlage), bekommen `uebersicht: false`.

Unter "Aktuelle Projekte" zeigt die Startseite bis zu drei Projekte.
Welche das sind und in welcher Reihenfolge, steuert `startseite: 1`, `2` und `3`.
Jede Zahl darf nur einmal vergeben sein.
Hat kein Projekt das Feld, zeigt die Startseite die ersten drei Projekte der Übersicht.

## Vorschaubild

Das Vorschaubild aus `bild` erscheint auf der Projektkarte im Format 16:9.
Damit man auf einen Blick erkennt, worum es geht, gelten diese Regeln:

- Format 16:9, zum Beispiel 1400 × 792 Pixel, am besten als WebP.
  Die Karte zeigt das Bild ungeschnitten, wichtige Inhalte dürfen also bis an den Rand gehen.
- Das Thema zeigen statt eines Gerätemockups: ein Foto vom Ort oder Gegenstand des Projekts oder ein vergrößerter Ausschnitt der Anwendung, in dem die Inhalte gut lesbar sind.
- Oben links etwas Platz lassen, dort liegt das Status-Badge.
- Ohne Bild erzeugt die Übersicht automatisch ein Muster.
