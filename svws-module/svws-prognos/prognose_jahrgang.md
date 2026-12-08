# Jahrgangsprognosen

Über die Jahrgangs-Kacheln gelangen Sie zur Schülerübersicht für Jahrgang 8, 9 oder 10.

Hier sehen Sie alle Schülerinnen und Schüler des gewählten Jahrgangs aus Ihrem SVWS-System und können deren Abschlussprognosen einsehen.

![Übersicht über einen ganzen Jahrgang](./graphics/svws_prognos_jahrgang_uebersicht.png "Erhalten Sie zeilenweise eine Übersicht über den Jahrgang.")

Nachdem Sie auf die Kachel eines Jahrgangs geklickt haben, erreichen Sie die Übersicht für den ganzen Jahrgang.

Oben rechts in der Kopfzeile können Sie **filtern**. Wählen Sie den Status aus, per Standard steht dieser auf *Aktiv*. Weiterhin können Sie auf *Klassen* filtern.

Sie ehalten eine Übersicht über jede Person:

In der Spalte **Abschluss** steht ein berechneter Abschluss und in der Spalte **ist Prognose** ist aufgeschlüsselt, 
* ob noch **X keine Berechnung** vorliegt/möglich war,
* ob der Abschluss eine **P Prognose** ist oder
* ob es sich schon um den endgültigen **A Abschluss** handelt.

Prognosen werden an Gesamtschulen zum Beispiel im Jahrgang 8 und 9 oder mit Quartalsnoten erstellt.

## Die Detailansicht

Mit einem Klick auf **>** öffnen Sie die Detailansicht.

![Kopfzeile der Jahrgangsprognosen](./graphics/svws_prognos_jahrgang_kopf.png "Die Kopfzeile der Jahrgangsprognosen.")

In der Kopfzeile können Sie links zur Kacheloberfläche zurückkehren oder über den **← Pfeil links** die Jahrgangsübersicht wieder aufrufen.

Ansonsten können Sie den *Lernabschnitt* und in diesem die *Halbjahr*esnoten oder die *Quartal*snoten als Grundlage von Berechnungen wählen.

Weiterhin lässt sich die *Schulform* ändern, hier stehen *Sekundarschule*, *Gesamtschule* und *Primusschule* zur Verfügung. 

Wie in der *Manuellen Prognose* werden die Noten mit ihren Kursarten ausgewertet und in einer Detailübersicht rechts aufgeschlüsselt. Sie können sehen, welcher Abschluss mit welchen Kriterien erreicht oder nicht erreicht wurde.

Unter **+ Fach hinzufügen** können Sie Fächer erzeugen, **Neu laden** holt die Daten frisch vom SVWS-Server und mit **Speichern** können eventuell in SVWS-Prognos gemacht Änderungen an Fächern, Noten, Kursarten und so weiter in den SVWS-Server geschrieben werden. Klicken Sie nicht auf **Speichern** werden Änderungen beim Schließen des Fensters verworfen.

![Notenübersicht](./graphics/svws_prognos_jahrgang_noten.png "Die Leistungsdaten einer Person und die Kursarten.")

Noten mit *LB*, also zum Beispiel *LBNW* sind *Lernbereichsnoten* die je nach APO/Abschluss zu bilden sind. So ist aus bestimmten Noten von Naturwissenschaftlichen Fächern über die Fachlehrkräfte eine Gesamtnote zu bilden und in den Leistungsdaten zu erfassen. LB-Noten werden nicht für alle Abschlüsse ausgewertet.

Basierend auf der eingestellten *Prüfungsordnung*, den *Noten* und den *Kursarten* wird eine Abschlussberechnung durchgeführt. Bei den Kursarten wird in *E*, *G* und *Sonstige* differenziert. Die E- und G-Zuordnungen müssen für die Fachleistungsdifferenzierungen in den vorgsehenen Fächern vorgesehen werden.

In der Spalte **Ign.** können Sie ein Fach für die Berechnung *ignorieren*, ohne dass dieses Fach gleich gelöscht wird. Der Schalter bei ignorieren hat keine Auswirkungen auf die Leistungsdaten im SVWS-Server. Er wird nicht übertragen und auch in SVWS-Prognos nicht gespeichert.

In der Spalte **FS** wird markiert, ob ein Fach eine *Fremdsprache* ist oder nicht. Achten Sie hier unbedingt darauf, dass die Fächer im SVWS-Server korrekt hinterlegt sind.

Mit dem **X** am Ende einer Zeile können Sie ein komplettes Fach löschen.

## Jahrgangsspezifische Besonderheiten

### Jahrgang 8

Im achten Jahrgang ist die Prognose eine Frühprognose. Die Berechnung zeigt, welchen Abschluss der Schüler oder die Schülerin erreichen würde, wenn die aktuellen Noten zum Abschlusszeitpunkt bestehen bleiben.

+ ESA und EESA werden geprüft
* MSA und MSA-Q werden geprüft

Da der Abschluss noch nicht unmittelbar bevorsteht, dient die Prognose der frühzeitigen Beratung und Förderplanung.

### Jahrgang 9

Die Prognose für Jahrgang 9 ist ebenfalls eine Hochrechnung.

+ EESA wird geprüft (kann am Ende von Jahrgang 9 erteilt werden)
+ MSA und MSA-Q werden geprüft

Die Ergebnisse eignen sich für Beratungsgespräche zur Schullaufbahnplanung.

### Jahrgang 10

+ ESA wird automatisch gewährt (gemäß APO-SI20 §40 Abs. 3 — unabhängig von den Noten)
+ EESA, MSA und MSA-Q werden geprüft

## Das Berechnungsfenster

Im Berechnungsfenster werden die Ergebnisse einer Berechnung und die Logik der Prüfungen offengelegt.

Den Abschluss sehen Sie jeweils deutlich im Kopf hervorgehoben, ebenso auf welchen Lernabschnitt sich die Berechnung bezieht und ob Halbjahres- oder Quartalsnoten verwendet wurden.

:::tip Änderungswarnung
Hier im Beispiel warnt SVWS-Prognos, dass die Berechnung mit manuell geänderten Daten erzeugt wurde, die so nicht im SVWS-Server abgelegt sind.
:::

Es werden aufsteigend die Abschlüsse einzeln durchgegangen.

![Das Berechnungsfenster für Abschlüsse](./graphics/svws_prognos_jahrgang_berechnungsfenster.png "")

Am Beispiel des ESA ist zu sehen, welche Fächer *ignoriert* werden, wie Fächer mit ihren (Noten) in *Fachgruppen* eingeordnet  werden und schließlich, welche *Defizite* gelten.

*FLD* steht für "Fachleistungsdifferenzierung" und es wird die Ebene, *E* oder *G*, ausgewiesen.

Ein erreichter Abschluss wird mit einem **✔ Haken** kenntlich gemacht.

Im Beispiel oben werden der ESA und EESA erreicht, der MSA jedoch nur "mit Ausgleich".

Ein MSA-Q wird im Beispiel nicht erreicht.