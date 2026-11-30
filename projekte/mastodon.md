---
title: social.muenchen.de - die städtische Mastodon-Instanz
description: Unter social.muenchen.de betreibt die Landeshauptstadt München eine eigene Mastodon-Instanz im Fediverse, offen lesbar ohne Konto und mit einem Backup, das den Anbieterwechsel mitplant.
status: in-arbeit
partner: Stadtweit
zeitraum: 2026
themen:
  - Digitale Souveränität
  - Open Source
  - Kommunikation
bild: /images/mastodon_vorschau.webp
---

<script setup>
import MastodonBackupDiagram from "../.vitepress/theme/components/MastodonBackupDiagram.vue";
</script>

# social.muenchen.de - die städtische Mastodon-Instanz <ProjectStatus />

Die Landeshauptstadt München betreibt unter [social.muenchen.de](https://social.muenchen.de) eine eigene Instanz im Fediverse.
Der Kanal ist seit dem Soft Launch im September 2026 erreichbar, aber noch nicht offiziell beworben.

Dieser Bericht beschreibt, wie wir dabei vorgegangen sind, wie die Instanz betrieben wird und welche Frage uns am meisten Arbeit gemacht hat.
Wir wollen zeigen, wie so ein Vorhaben im InnoLab abläuft.

## Ausgangslage

Eine Verwaltung veröffentlicht Informationen, die alle erreichen sollen.
Auf kommerziellen Plattformen entscheidet jedoch der Betreiber, wer diese Informationen wann zu sehen bekommt, ob für das Mitlesen ein Konto nötig ist und zu welchen Bedingungen der Zugang bestehen bleibt.
Diese Bedingungen können sich ändern, ohne dass die Stadt gefragt wird.

Mastodon ist eine quelloffene Software für Kurznachrichtendienste.
Über den offenen W3C-Standard ActivityPub ist eine Instanz mit vielen weiteren Servern verbunden, dem sogenannten Fediverse.
Wer einem städtischen Profil folgen möchte, braucht deshalb kein Konto bei uns, sondern kann das von jedem anderen Server im Fediverse aus tun.
Und wer nur mitlesen will, ruft social.muenchen.de ohne Anmeldung im Browser auf.

Den Anstoß für das Vorhaben hat das InnoLab selbst gegeben.
Es gab keinen äußeren Termin und keinen Plattformwechsel, der uns getrieben hätte.
Wir wollten wissen, was es für eine Stadtverwaltung bedeutet, einen solchen Kanal selbst zu betreiben.

## Rahmen und Ziele

Die Ziele:

- Eine von der Stadt selbst verantwortete Instanz für die Kommunikation städtischer Stellen.
- Zugang zu allen Inhalten ohne Konto und ohne Anmeldung, zusätzlich als Web-Feed maschinell abrufbar.
- Anschluss an offene Standards statt an eine einzelne Plattform.
- Betrieb mit Standardsoftware ohne Eigenentwicklung.

Beteiligt waren das InnoLab und der Betrieb von it@M.
Konten bekommen ausschließlich städtische Stellen, die Registrierung ist nicht offen.
Moderiert und redigiert wird dezentral: Jeder Account verantwortet das eigene Profil.

## Betriebsmodell

Die Instanz läuft bei einem deutschen Hosting-Anbieter in einem Rechenzentrum in Frankfurt.
Einmal täglich wird ein Abbild aller Daten (Posts, Accounts usw.) vollständig in das städtische Rechenzentrum gesichert.
Eingesetzt wird die neuste Mastodon-Version, aktuell ist das Version 4.7.

Die Instanz ist datensparsam ausgelegt.
Wer mitliest, braucht kein Konto, es gibt kein Tracking und keine Analyse-Cookies.
IP-Adressen aus den Serverprotokollen werden spätestens nach 14 Tagen gelöscht, Nutzungsprofile über Bürgerinnen und Bürger werden nicht gebildet.

Von der Entscheidung bis zur technisch lauffähigen Instanz vergingen nur wenige Monate.
Das war möglich, weil nichts entwickelt wurde.
Mastodon ist ausgereifte Open-Source-Software mit einer großen Community, und die Arbeit lag entsprechend nicht im Code, sondern in der Einbettung in die Verwaltung: Betrieb, Freigabeprozess, Backup, Regelwerk und Nutzung.

## Test und Abnahme

Vor der Freigabe haben wir die Instanz manuell getestet, aus dem Verwaltungsnetz und aus dem offenen Internet.
Grundlage war die offizielle Mastodon-Dokumentation.
Geprüft wurden Profil, Posts, Interaktion, Zitate, Barrierefreiheit sowie die Moderations- und Administrationsfunktionen, dazu die Sicht von außen ohne Anmeldung.

## Die Frage, die uns am meisten beschäftigt hat

Technisch verlief das Vorhaben unauffällig.
Große Hürden gab es nicht, mit einer Ausnahme: Backup und Exit.

Für klassische Fachverfahren gibt es in einer Verwaltung eingespielte Antworten auf die Frage, wie man Daten sichert.
Für eine Fediverse-Instanz gab es ein solches Standardverfahren schlicht nicht.
Das mussten wir neu denken, und es hat sich als der eigentliche Erkenntnisgewinn des Vorhabens herausgestellt.

Vier Punkte waren dabei zu klären:

- **Kein Standardverfahren vorhanden.**
  Es gab nichts, was wir hätten übernehmen können.
  Backup-Umfang, Rhythmus und Wiederanlauf mussten für diesen Anwendungsfall erst definiert werden.
- **Rückholbarkeit ins städtische Rechenzentrum.**
  Die tägliche Sicherung in das eigene Rechenzentrum stellt sicher, dass die Stadt den Betrieb jederzeit selbst übernehmen kann.
- **Wechsel des Anbieters möglich halten.**
  Die Instanz soll ohne Datenverlust zu einem anderen Anbieter umziehen können.
- **Konten und Follower bleiben erhalten.**
  Der Umzug soll die Instanz als Ganzes betreffen, nicht die einzelnen Profile.
  Niemand soll seine Follower-Beziehungen neu aufbauen müssen, nur weil die Stadt den Betreiber wechselt.

Das Ergebnis ist ein Backup, aus dem sich die Instanz spiegelbildlich auf neuer Hardware wiederherstellen lässt.
Gesichert sind dabei auch Konten, Schlüsselmaterial und Follower-Beziehungen.
Die Domain social.muenchen.de bleibt in jedem Fall bei der Stadt, und damit merken die Profile und ihre Follower von einem Betreiberwechsel nichts.

<MastodonBackupDiagram />

_Das Backup liegt im städtischen Rechenzentrum und trägt die ganze Instanz._

Wer digitale Souveränität ernst meint, muss einen möglichen Aus- oder Umstieg mitplanen, und zwar beim Aufbau der Infrastruktur und nicht erst bei der Kündigung.
Souveränität zeigt sich nicht nur daran, wo ein Server steht, sondern auch daran, ob man ihn ohne große Schmerzen wechseln kann.

## Stand

Die Instanz ist im Soft Launch seit September erreichbar und wird noch nicht aktiv beworben.

Wer in einer anderen Kommune Vergleichbares plant: Sprecht uns an.
Die Erfahrungen zu Betriebsmodell, Backup und Exit-Konzept geben wir gern weiter.

## Weitere Informationen

- [social.muenchen.de](https://social.muenchen.de)
- [Mastodon-Dokumentation](https://docs.joinmastodon.org)
- [Open Source bei der Landeshauptstadt München](https://opensource.muenchen.de)
- [Datenschutzerklärung der Instanz](https://social.muenchen.de/privacy-policy)
