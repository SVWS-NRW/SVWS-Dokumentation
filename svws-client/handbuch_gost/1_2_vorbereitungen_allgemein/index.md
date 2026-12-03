# Grundlegende Vorbereitungen der Datenbank

Diese Vorbereitungen sind in der Regel nur einmal vorzunehmen – und auch nur dann, wenn die Daten noch nicht vollständig korrekt sind. Ist Ihre Datenbank gut eingerichtet: Das haben Sie oder Ihre Vorgängerinnen und Vorgänger gut gemacht!

:::tip Korrekte Einstellungen finden
Als Quelle für statistisch korrekte Einstellungen – etwa für Fächer oder Kursarten, damit die Prüfalgorithmen für Laufbahnen, Zulassungen und Abschlüsse funktionieren – empfehlen sich die Schlüsseltabellen und Eintragungshilfen der Amtlichen Schuldaten (ASD) für die jährliche Statistik. Auch wenn die Oberstufenkoordination sonst nicht mit der Statistik betraut ist, lohnt sich eine Lektüre.
:::

Starten Sie SchILD-NRW 3 und melden Sie sich an:

![Login SchILD 3](./graphics/login_schild3.png "Loggen Sie sich mit Ihrer Kennung in SchILD-NRW 3 ein.")

Für Arbeiten im SVWS-Client melden Sie sich dort an. Den SVWS-Client starten Sie über einen normalen Internetbrowser.

![Login SVWS-Client](./graphics/client_login.png "Starten Sie den Client über das Icon auf dem Desktop oder indem Sie in einem Browser die Serveradresse eingeben.")

Für beide Programme sollte es ein Icon auf Ihrem Desktop geben. Sofern es keines gibt, wenden Sie sich an Ihre IT. Sie werden diese zwei Programme sehr oft starten.

:::warning Statistikrelevante Felder
Einige Daten sind relevant für die jährliche Statistik der Amtlichen Schuldaten (ASD). Füllen Sie diese Felder korrekt aus: Die automatischen Prüfungen und Prozesse funktionieren nur mit korrekten Einträgen, und der für die Statistik zuständigen Person erleichtern Sie die jährliche Arbeit sehr.

In **SchILD-NRW 3** kennzeichnet ein \* die **statistikrelevanten Felder**. Unter **Verwaltung ➜ Einstellungen ➜ Individuelle Einstellungen** kann auch eine Farbe zum Hervorheben dieser Felder gesetzt werden. Im *SVWS-Client* werden statistikrelevante Felder durch ein lila Balkendiagramm gekennzeichnet.
:::

## Benutzer mit ausreichenden Rechten einrichten

Also Koordinator der Oberstufe benötigen einen Datenbankbenutzer mit ausreichenden Rechten. Mit diesem Benutzer melden Sie sich sowohl bei SchILD-NRW 3 als auch beim SVWS-Client an. Sprechen Sie hierzu bei Bedarf Ihre SVWS-Administration an (typischerweise ist das am Gymnasium oder an der Gesamtschule "die Person, die SchILD macht" oder ein Schulleitungsmitglied).

Ihr Benutzer sollte Folgendes können:

+ Alle Daten (Schule, Schüler, Lehrer, Kataloge, ...) ansehen.
+ Leistungsdaten von Schülern ändern (allgemein oder funktionsbezogen).
+ Reports/Berichte drucken, ansehen, ändern, löschen.
+ Alles im- und exportieren.
+ Backups durchführen und einspielen.
+ Kataloge vollständig bearbeiten.
+ Stundenpläne bearbeiten.
+ Das Notenmodul im SVWS-Client verwenden.
+ Alles bezogen auf die Oberstufe.

Die Beratungslehrkräfte werden nicht alle die vollen Rechte wie oben benötigen. Überlegen Sie, welche Rechte für eine Beratungslehrkraft grundsätzlich notwendig sind und welche Sie eventuell einzelnen Personen darüberhinausgehend zuweisen möchten. Jede Schule organisiert Zusammenarbeit und Aufgabenverteilung individuell und dies hat auf die unterschiedlichen Nutzerrechte Auswirkungen.

Hat Ihre Schule die SchILD- und SVWS-Administration nicht vergeben, kann darüber nachgedacht werden, jemanden damit zu beauftragen. 

:::tip Nehmen Sie die Möglichkeit wahr, zu delegieren
An vielen Schulen gibt es Beauftragte für Schulverwaltungsaufgaben, SchILD-Administration oder Statistik. Eventuell müssen Sie zum Beispiel die Versetzungstabelle gar nicht selbst konfigurieren.

Es empfiehlt sich jedoch, alle Einstellungen selbst auf Korrektheit zu prüfen – ganz besonders die Fächer. Fehleinstellungen kosten am Ende Ihre Zeit und Nerven.
:::

:::tip Funktionsbezogene Rechte
Ist ein Recht *"funktionsbezogen"*, besitzen es eingetragene Klassenlehrkräfte (in der GOSt also die Jahrgangsleitungen bzw. Jahrgangsberatungslehrkräfte) oder **Abteilungsleitungen**, denen die Jahrgänge zugeordnet sind, für ihre jeweiligen Klassen bzw. Abteilungen.
:::

## Jahrgangstabelle, Klassen- und Versetzungstabelle

Damit die Regeln der APO-GOSt für Versetzungen und andere Prüfungen greifen, müssen die Schülerinnen und Schüler korrekt definierten Jahrgängen und Klassen zugeordnet sein.

### Jahrgänge

Richten Sie zuerst die Jahrgänge im SVWS-Client oder in SchILD-NRW 3 ein oder kontrollieren Sie die Einträge.

![Öffnen Sie die App Schule im SVWS-Client](./graphics/client_appschule.png "Bearbeiten Sie Kataloge über die App Schule im SVWS-Client.")

Die Apps – hier die **App Schule** – finden Sie links oder oben in der Kopfleiste des SVWS-Clients. Öffnen Sie **App Schule ➜ Kataloge ➜ Jahrgänge**.

![Die Jahrgangstabelle im SVWS-Client](./graphics/client_jahrgaenge.png "Kontrollieren Sie die Jahrgangstabelle.")

Alternativ verwenden Sie SchILD-NRW 3 und öffnen dort **Kataloge ➜ Jahrgänge**.

![Die Jahrgangstabelle von SchILD3](./graphics/s3_jahrgaenge.png "Kontrollieren Sie die Jahrgangstabelle.")

In allen Einstellungen von SchILD-NRW 3 sind die *gelb hinterlegten Felder* unbedingt zu beachten: Sie müssen ASD-konform *und* korrekt befüllt sein – sonst gibt es Probleme! Oftmals lassen sich hier auch nur ASD-konforme Einträge vornehmen.

Kontrollieren Sie Ihre Oberstufenjahrgänge:

* Die Spalte **Sek.-Stufe** muss korrekt von *SII-1* für die EF bis *SII-3* für die Q2 befüllt sein.
* Die Spalte **Folgejahrgang** muss jeweils den korrekten Eintrag haben, denn darauf greift der Versetzungsalgorithmus zurück.

Im Screenshot ist zu erkennen, dass die Beispielschule ein Gymnasium ist: Die **Restabschnitte** stehen in der Q2 bei zwei Halbjahren und erhöhen sich mit jedem Schuljahr um zwei bis zum Jahrgang 5. Mit den Restabschnitten wird berechnet, wie lange eine Schülerin oder ein Schüler noch bis zum Ende des vorgesehenen Bildungsganges braucht.

An einer Gesamtschule sehen die Restabschnitte anders aus: Zählen Sie von der Q2 von *2* über *4* bis *6* zur EF hoch, dann setzen Sie bei *Jahrgang 10* wieder mit *2* ein und zählen von dort wieder jeweils zwei Abschnitte hoch. Der Hintergrund ist, dass an der Gesamtschule zuerst die Jahrgänge 5 bis 10 abgeschlossen werden und die GOSt für die dort angemeldeten Schülerinnen und Schüler neu einsetzt.

Sind noch alte Jahrgänge gelistet, die nicht mehr gebraucht werden – typischerweise "11", "12" und "13" –, stellen Sie diese auf "nicht sichtbar", indem Sie den Haken entfernen.

Ein Berufskolleg kann hier alle Jahrgänge der unterschiedlichen Bildungsgänge einrichten, also eine GOSt bis zur 13 oder auch eine alternative Oberstufe bis Klasse 14.

### Klassen

Gehen Sie als Nächstes in **SchILD-NRW 3** in die **Kataloge ➜ Klassen-/Versetzungstabelle** und legen Sie Klassen für Ihre Oberstufenjahrgänge an. Wie bei den Jahrgängen tragen Sie hier Vorgänger- und Folgeklasse ein. Die Q2 hat keine Folgeklasse.

![SchILD-NRW 3 Klassen/Versetzungstabelle](./graphics/s3_klassen.png "Rufen Sie über Kataloge die Klassen- und Versetzungstabelle auf.")

Wählen Sie die passende Schulgliederung und Prüfungsordnung aus. Die **Prüfungsordnung** ist die für den jeweiligen Jahrgang gültige APO-GOSt. Als **Klassenleitung** können Sie Ihre Jahrgangsberatungslehrkräfte hinterlegen.

![Details zu Klassen, hier die EF](./graphics/s3_klassen_detail.png "Details zu EF.")

Die übrigen Details sind meist unkompliziert: Die Gliederung ist vorgegeben, Ganztagsunterricht gibt es nicht, alles ist eine Regelklasse, und die APO-GOSt ist normalerweise nicht differenziert. Im Beispiel wurde der EF die Vorgängerklasse EF gegeben, da eine individuelle Zuordnung zur 10.1, 10/B oder ähnlich ohnehin nicht in der Klassentabelle abzubilden ist.

Beachten Sie, dass sich hier die **Noteneingabe sperren** lässt. Dann kann außerhalb der Notenzeiträume niemand ohne das Recht, Klassen zu bearbeiten, Noten ändern – auch wenn der verwendete Benutzer dies eigentlich dürfte.

Fahren Sie mit der [Einstellung und Kontrolle der Fächer](voreinstellungen_faecher.md) fort.
