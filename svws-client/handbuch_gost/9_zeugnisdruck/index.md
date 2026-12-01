# Zeugnisdruck

Zeugnisse werden als Reports gedruckt – genauso wie Kurs- und Notenlisten (siehe Kapitel VI). Technisch kommt nichts Neues hinzu; entscheidend ist, dass alle für den Zeugnisdruck nötigen Daten erfasst sind:

* das korrekte Datum für *Konferenz*, *Zeugnis* und gegebenenfalls *Entlassung*,
* eine letztmalig kontrollierte *Sprachenfolge*,
* alle *Zeugnisbemerkungen* – typischerweise nur noch das *außerunterrichtliche Engagement*, sofern es auf dem Zeugnis stehen soll.

Beachten Sie außerdem den Artikel *Häufige Fehler beim Zeugnisdruck* in der SVWS-Dokumentation.

::: tip Abitur im Anschluss
Dieses Kapitel beschreibt den Zeugnisdruck allgemein für die EF und die Q-Phase. Was beim Druck der Abiturzeugnisse zusätzlich zu beachten ist, folgt in Kapitel X.
:::

## Versetzung, Wiederholung, Abgang und Abschluss

Bevor Sie Zeugnisse drucken, legen Sie für alle Schülerinnen und Schüler fest, ob sie versetzt werden, wiederholen, abgehen oder einen Abschluss erreichen:

* Eine echte *Versetzung* gibt es nur von der EF in die Q-Phase.
* In der Q-Phase gehen die Schülerinnen und Schüler ohne eigenen Status ins nächste Halbjahr über. Wird nach einer Beratung wiederholt, stellen Sie eine normale Leistungsübersicht aus und verbuchen die Person als Wiederholer (siehe unten).
* Geht jemand ab, stellen Sie ein **Abgangszeugnis** aus. Es wird immer dann ausgestellt, wenn jemand die Schule im laufenden Halbjahr verlässt oder ohne den im *Bildungsgang* vorgesehenen Abschluss – in der gymnasialen Oberstufe das *Abitur* – verlässt. Für rechtssicheres Handeln konsultieren Sie die Rechtstexte (SchulG, APO GOSt) und gegebenenfalls Ihre Schulaufsicht.
* Das *Abschlusszeugnis* ist das Abiturzeugnis.

## Die Zeugnisanlagen installieren

Die **Anlagen** – die verschiedenen Zeugnisse und Leistungsübersichten für die Sek II – sind auf der [Webseite des MSB für Schulverwaltungssoftware](https://svws.nrw.de) im Bereich der Reports verlinkt. Laden Sie dort das Zeugnispaket für die Sekundarstufe II herunter (das Layout der Webseite kann sich ändern):

![Download Anlagen SII](./graphics/svws_anlagen_sII_download.png "Laden Sie das Zeugnispaket für die Sekundarstufe II als gepackte Datei herunter.")

Der Download ist eine gepackte Datei. Legen Sie sie in Ihrer Zeugnisstruktur im SVWS-Arbeitsverzeichnis ab (siehe „Reports hinzufügen“ in Kapitel VI), zum Beispiel unter:

`S:\SVWS-Arbeitsverzeichnis\SchILD-Reports\Zeugnisse\Schuljahr 2025_26_1`

Mit einem eigenen Ordner für jedes Schuljahr und Halbjahr haben Sie für jeden Lernabschnitt alle damals verwendeten Zeugnisse mit genau den damaligen Einstellungen parat. Im Beispiel gibt es in jedem Lernabschnitt zusätzlich einen Ordner für die SII, damit die Formulare von denen der SI getrennt bleiben.

![Struktur SVWS-Arbeitsverzeichnis](./graphics/reports_struktur.png "Die Struktur im SVWS-Arbeitsverzeichnis für die Zeugnisse.")

Entpacken Sie die Datei mit `rechte Maustaste ➜ Alle extrahieren...` direkt in diesen Ordner:

![Dateien entpacken](./graphics/reports_entpacken.png "Entpacken Sie die Dateien.")

Windows schlägt vor, in einen weiteren Unterordner mit dem Namen der gepackten Datei zu entpacken. Das ist unübersichtlich; löschen Sie diesen Teil des Pfades:

![Entpacken ohne zip-Unterordner](./graphics/reports_entpacken_extra.png "Entpacken, ohne dass ein Unterordner der Dateiversion erzeugt wird.")

Die Anlagen liegen nun im *Lernabschnitts-Ordner für die SII* im Unterordner *"GymOb"*:

![Anlagen aus der Zip](./graphics/reports_anlagen.png "Alle Anlagen aus dem Zeugnispaket stehen nun zur Verfügung.")

Von oben nach unten finden Sie:

* die Anlagen 03 und 04 für die EF (Zeugnis und Abgangszeugnis),
* die Laufbahnbescheinigung für die ersten drei Halbjahre der Q-Phase (05a) und das Ergebnis der ersten Konferenz des Zentralen Abiturausschusses, die über die Zulassung zur Abiturprüfung entscheidet (05b),
* die Anlagen zum Abgang in der Q-Phase – auch vor der Abiturprüfung – und zu den verschiedenen Nichtzulassungen,
* das Abiturzeugnis (Anlage 12),
* die Anlagen bei Nichtbestehen der Abiturprüfung; sie unterscheiden sich darin, ob eine Wiederholung zulässig ist.

Ganz unten steht die *Zeugniseinstellungen.ini*, eine Textdatei, in der Sie das Aussehen und die Datenquellen der Anlagen konfigurieren.

![Zeugniseinstellungen.ini](./graphics/reports_zeugniseinstellungen.png "Die Zeugniseinstellungen.ini zur Konfiguration der Anlagen.")

Über die Schalter hinter der jeweiligen Zeile steuern Sie, wie die Zeugnisse erzeugt werden. Sollen die Unterschriftenbereiche zum Beispiel generell *ohne* Vornamen erscheinen, setzen Sie

`Unterschriften mit Vornamen=N`

Ebenso lassen sich die Quellen für Zeugnisdaten und andere Angaben ändern. Welche Schalter in welchem Bereich möglich sind, steht am Ende der Datei:

![Einstelloptionen am Ende der Datei](./graphics/reports_zeugniseinstellungen_schalter.png "Entnehmen Sie mögliche Einstellungen der Zusammenfassung am Ende der Datei.")

Ausführlich beschreibt dies ein Artikel in der Dokumentation zu SchILD-NRW 3.

## Wiederholer

Wiederholer werden in mehreren Schritten verbucht. Viele Fehler in der Praxis entstehen hier durch falsch gesetzte Haken.

1. **Vor dem Schuljahreswechsel:** Tragen Sie in SchILD-NRW 3 im Reiter **Schüler** in den Leistungsdaten den bisherigen Jahrgang als **Folgeklasse** ein – eine Schülerin der Q1 geht also wieder in die Q1. Setzen Sie den passenden Versetzungsvermerk (in der EF zum Beispiel "nicht versetzt"). Beim Schuljahreswechsel wird die Person dann automatisch richtig zugeordnet.
2. **Nach dem Schuljahreswechsel:** Sobald der neue Lernabschnitt angelegt ist, markieren Sie den wiederholten (alten) Lernabschnitt als **2. Durchgang oder höher** und entfernen den Haken bei **Gewerteter Abschnitt**. Der neue Abschnitt bleibt gewertet.

![Wiederholten Abschnitt markieren](./graphics/schild_wiederholer_abschnitt.png "Markieren Sie wiederholte Abschnitte als nicht gewertet.")

Typische Fehler sind ein wiederholter Abschnitt, der zusammen mit dem neuen als *gewertet* markiert ist, oder ein neuer Abschnitt, der nicht gewertet ist.

## Abgangsdaten

![Abgangsdatum Q1-Abgang](./graphics/schild_abgang.png "Eine Schülerin der Q1 geht in den Beruf.")

Im Screenshot verlässt eine Schülerin der Q1 die Schule und wechselt in den Beruf. Zwingend gesetzt werden **Entlassung am**, der **Entlassjahrgang** und die **Art des Abschlusses**. Mit dem kleinen *Pfeil nach unten* ▼ wird die eigene Schule in den Bereich **Alle bisher besuchten Schulen** übernommen.

::: tip Sprachenfolge und FHR prüfen
Achten Sie besonders bei Abgängen mitten im Schuljahr oder vor dem Zeugnisprozess darauf, dass das Ende der Sprachenfolgen korrekt gesetzt ist. Prüfen Sie bei Abgängen aus der Q-Phase außerdem, ob die FHR erreicht wurde (siehe Kapitel VIII).
:::

Für die Schülerin im Beispiel ist die *Anlage 06 - Abgangszeugnis Q11-Q22* das richtige Zeugnis: Sie hat zwar die FHR erreicht, aber nicht das Ziel des Bildungsganges, das Abitur.

## Zeugnisse drucken und Abgänger ausschulen

### Zeugnisdruck

Wählen Sie die Schülerinnen und Schüler aus, die dieselbe Anlage erhalten. Beim Übergang von der EF in die Q1 empfiehlt es sich, zuerst die Abgänger zu verarbeiten und auszuschulen und anschließend die Zeugnisse aller Versetzten zu drucken; diese werden mit dem Schuljahreswechsel versetzt.

Öffnen Sie die **Reportverwaltung** und wählen Sie die passende Anlage, die Sie zuvor über die Zeugniseinstellungen.ini konfiguriert haben. Im Screenshot ist exemplarisch die *Anlage 04 - Abgangszeugnis EF* markiert; für die Q1-Abgängerin aus dem Beispiel oben wählen Sie die *Anlage 06*.

![Reportdruck](./graphics/schild_report_zeugnisdruck.png "Wählen Sie die passenden Schüler aus und drucken Sie dann die passende Anlage.")

Starten Sie den Druck mit einem `Doppelklick` und wählen Sie im Druckdialog wie gewohnt (siehe Kapitel VI) *Vorschau* oder *Drucker* sowie die aktive Person, die angehakten Personen oder die ganze Gruppe.

![Druckart wählen](./graphics/reports_druckart.png "Wählen Sie, wer wohin gedruckt werden soll.")

Die erzeugten Zeugnisse sind anschließend zu unterschreiben und zu siegeln.

### Ausschulung

Sind die Daten zum Schulbesuch gesetzt, schulen Sie die Schülerinnen und Schüler aus, indem Sie ihren **Status** auf *Abschluss* oder *Abgang* setzen. Das geht direkt in den *Individualdaten*.

![Status ändern](./graphics/schild_status.png "Ändern Sie den passenden Status.")

Danach sind die Schülerinnen und Schüler nicht mehr als *aktiv* in Ihren Jahrgängen vorhanden. Je nach Einstellung in SchILD müssen Quell- und Zielstatus im Schülercontainer ausgewählt sein; im Beispiel können Schüler von *"Aktiv"* auf *"Abschluss"* gestellt werden.

![Schülercontainer Quell- und Zielstatus](./graphics/schild_status_schülercontainer.png "Aktivieren Sie Quell- und Zielstatus im Schülercontainer.")

#### Ausschulung per Gruppenprozess

Für größere Gruppen erledigen Sie diese Schritte per Gruppenprozess:

* Unter **Gruppenprozesse ➔ Noten/Zeugnisvorbereitung** setzen Sie das `Konferenz-/Zeugnisdatum`.
* Unter **Gruppenprozesse ➔ Allgemein** setzen Sie die `Eigene Schule in Abgangsliste`.
* Mit **Gruppenprozesse ➔ Noten/Zeugnisvorbereitung ➔ Zeugnisse drucken und Schüler ausschulen** drucken und schulen Sie eine Gruppe, die dieselbe Anlage erhält (etwa alle Abgänger eines Jahrgangs oder alle mit Abitur), in einem Durchgang aus.

![Ausschulen per Gruppenprozess](./graphics/reports_gruppenprozess_ausschulen.png "Schulen Sie Schüler per Gruppe aus.")

Setzen Sie für die Gruppe den neuen *Status*, *Entlassdatum*, *Entlassgrund* und die *Art des Abschlusses*. Klicken Sie dann auf `Zeugnisse drucken`, gehen Sie in die **Reportverwaltung** und drucken Sie die Anlage wie oben beschrieben. Anschließend sind die Zeugnisse gedruckt und die Schülerinnen und Schüler wie eingestellt ausgeschult.

## Archivierung

Gedruckte Zeugnisse, besonders *Abschluss-* und *Abgangszeugnisse*, sind zu archivieren. Die Fristen sind der jeweils geltenden Verordnung zu entnehmen; zum Zeitpunkt der Erstellung (2026) sind das 50 Jahre.

* **Papier:** Drucken Sie Zweitschriften und legen Sie sie im Schularchiv ab. Papierkopien empfehlen sich, weil sie auch nach Jahrzehnten noch ohne Probleme gelesen und kopiert werden können.
* **Digital:** Zusätzlich können Sie PDF-Kopien erzeugen – auch für alle anderen Zeugnisse. Sind die **Dokumentenverwaltung** und das **Zeugnisarchiv** in den Report-Einstellungen von SchILD-NRW 3 aktiviert, stehen sie im Druckdialog als Ziel zur Verfügung: *nur Archivierung (in Dokumentenverwaltung)* bzw. *Archivierung in Zeugnisarchiv*.

::: warning Die digitale Ablage ersetzt das Papierarchiv nicht
Die automatische Datenlöschung von SchILD-NRW 3 löscht die Dokumentenverwaltung einer Schülerin oder eines Schülers nach 10 Jahren (Stand 2026). Für die 50-jährige Aufbewahrung von Zeugnissen reicht die digitale Ablage in SchILD daher nicht aus. Beachten Sie die jeweils geltenden Aufbewahrungs- und Löschfristen für analoges und digitales Archivgut.
:::

::: tip Digitale Kopien nach dem Ausschulen
Nach dem Ausschulen sind die Schülerinnen und Schüler nicht mehr in der Auswahl *Status: Aktiv*. Wollen Sie anschließend noch digitale Kopien erzeugen, wählen Sie sie über **Auswahl ➔ Schülerfilter** erneut aus: Filtern Sie auf *Status: Abschluss* oder *Status: Abgang* im aktuellen Lernabschnitt und Jahrgang und wiederholen Sie den Druck mit dem Archivierungsziel.
:::
