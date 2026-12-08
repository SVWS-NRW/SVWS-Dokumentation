# SVWS-Prognos

Willkommen beim Anwenderhandbuch für SVWS-Prognos.

>[!TIP] Pre-Release
>Das Prognosewerkzeug ist noch nicht offiziell veröffentlicht.
>
>Stand der Dokumentation *SVWS Prognos 0.5.1*. Derzeit sind neben der Technik noch Noten-Konstellation auf Korrektheit zu testen.

**SVWS-Prognos** ist ein Werkzeug zur Berechnung von Schulabschlussprognosen an
* Gesamtschulen,
* Sekundarschulen und
* Primusschulen

in Nordrhein-Westfalen.

SVWS-Prognos liest Noten und Lernabschnittsdaten direkt aus Ihrem SVWS-Server und berechnet, welchen Schulabschluss ein Schüler oder eine Schülerin nach dem aktuellen Stand voraussichtlich erreichen würde.

Veränderte Daten - *Noten* und *Abschlussberechnungen* - können auf Wunsch zurück in den SVWS-Server übertragen werden (`Speichern`). Veränderte *Kursarten* werden derzeit *nicht* in den SVWS-Server übertragen, sondern nur im Berechnungstext vermerkt.

>[!NOTE] Berechnungsgrundlage
>Die Berechnungen sind gemäß der Ausbildungsordnung Sekundarstufe I, gültig ab 01.08.2020 (APO-SI20).

Hierbei werden die Daten für SVWS-Prognos ausschließlich auf dem Client-Rechner verarbeitet. Derzeit werden keine Daten zurück an den SVWS-Server oder die Festplatte des Clients geschrieben.

>[!TIP] Fehler in der Berechnung melden
>Wenn Sie einen Fehler in der Berechnung melden möchten, schreiben Sie ein Issue auf dem GitHub von SVWS-Prognos, nutzen den Support im Forum oder wenden sich mit der Fehlerbeschreibung an die Ihrer Schule zugeordnete Fachberatung.