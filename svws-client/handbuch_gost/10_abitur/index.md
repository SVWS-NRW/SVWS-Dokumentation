# Abitur

Der Abiturprozess folgt diesem Ablauf:

1. Die Zulassung zur Abiturprüfung beruht auf den Leistungen der Q-Phase. Darüber entscheidet der Zentrale Abiturausschuss (ZAA) in seiner ersten Sitzung anhand der Kriterien der APO-GOSt.
2. Nach der Zulassung werden die Abiturprüfungen geplant. Dafür treten die Fachprüfungsausschüsse zusammen.
3. Anschließend werden bei Bedarf Bestehensprüfungen und auf Wunsch freiwillige mündliche Prüfungen angesetzt. Die Ergebnisse wertet der ZAA in seiner zweiten Sitzung aus; sie werden den Schülerinnen und Schülern bekanntgegeben.
4. Nach allen Prüfungen werden die Ergebnisse in der dritten Sitzung des ZAA zusammengeführt, und die Endauswertung findet statt. Bei Bestehen wird die Allgemeine Hochschulreife zuerkannt.
5. Die Abschluss- und Abgangszeugnisse werden gedruckt und ausgegeben.
6. In der Datenbank werden die notwendigen Schritte für die Schülermenge ausgeführt: Die meisten gehen in den Abschluss, einige werden Abgänger, andere wiederholen.

```` mermaid
flowchart LR
     A --Keine Zulassung--> C{Freie Entscheidung oder<br>Notwendigkeit des Abgangs}
     C --Wiederholung--> E(Verbleib oder<br>Schulwechsel)
     C --Abgang----> D>Verlassen Ihrer<br>Schule]
     A[(Leistungen der Q-Phase)] ==Zulassung (1. ZAA)==> F{Abiturprüfungen}
     F --Nichtbestehen--> D
     F ==Bestehensprüfung==> G{Weitere Prüfung}
     F -.(Freiwillige Prüfung).-> G
     G --> D
     F ==Bestehen===> H>3. ZAA<br>Abitur]
     G ==Erfolg==> H
````

::: warning Rechtstexte lesen
Beim Abitur kommt es bei Beschlussfähigkeit, Berechtigungen, Rücktritten, Wiederholungen, Zulassungen und Zeugnisformularen genau auf die rechtlichen Details an. Lesen Sie als Oberstufenkoordination oder deren Vertretung spätestens jetzt die relevanten Rechtstexte (siehe „Der Rechtsrahmen“ in der Einführung).
:::

## Abitur mit SchILD-NRW 3

Das Abitur wird mit SchILD-NRW 3 verwaltet. Im SVWS-Client wird der Abiturprozess derzeit ebenfalls entwickelt und künftig als Alternative oder Ersatz bereitstehen.

Wählen Sie im Schülercontainer ausschließlich Ihre Q2 aus, damit der Reiter **Abitur** zur Verfügung steht.

Die Vorbereitungen unterscheiden sich nicht von denen für andere Zeugnisse (siehe Kapitel VIII). Kontrollieren Sie:

* Sind die korrekten Konferenz- und Zeugnisdaten gesetzt?
* Sind alle Leistungsdaten vorhanden?
* Ist die Sprachenfolge letztmalig aktualisiert?
* Sind die **Projektkursthemen** in den *fachbezogenen Bemerkungen* eingetragen?
* Sind *außerunterrichtliches Engagement* und Mitarbeit in der *Schülervertretung* rechtzeitig eingesammelt?
* Ist die **FHR** für die ganze Q2 berechnet und geprüft?

::: tip Fragen Sie die Abiturientendaten ab
Zur Vorbereitung kann eine *Abfrage der Abiturientendaten* sinnvoll sein. Sind die Namen – die sich durchaus ändern können – aktuell und genau wie auf der *Geburtsurkunde* oder einer Urkunde über eine Namensänderung? Ist das *Geburtsdatum* garantiert korrekt? Soll die *Konfession* auf dem Zeugnis stehen oder nicht? (Das wird über einen Haken in den *Individualdaten* gesteuert.)
:::

![Reiter Abitur vor der Zulassung](./graphics/s3_reiter_abitur_zulassung.png "Der Reiter Abitur zur Zulassung.")

Das Abitur wird größtenteils über diesen Reiter verwaltet. Er lässt sich auch über *Gruppenprozesse* befüllen (siehe unten). Im Regelfall laufen die Schritte per Gruppenprozess für den ganzen Jahrgang; die Bearbeitung im Reiter selbst ist vor allem für Kontrolle und Einzelfälle gedacht.

### Der Bereich Abiturfächer

Im Reiter Abitur sind die Spalten unter **Abiturfächer** wichtig. Von links nach rechts bilden sie den Weg zum Abitur ab:

* Zuerst werden die Leistungsdaten aus den Lernabschnitten geholt.
* Dann werden die einzubringenden Kurse markiert. Mit einem `Doppelklick` wählen Sie Markierungen an oder ab. Der Algorithmus findet in der Regel zuverlässig die beste Kombination; trotzdem müssen Sie alle Markierungen persönlich kontrollieren.
* Anschließend wird die Zulassung berechnet. Die Spalte **Zul.** zeigt die gewichtete Punktsumme (im Beispiel GK einfach, LK doppelt), die Spalte **DS** den Durchschnitt in *Punkten*.
* Dann werden die Prüfungsergebnisse eingetragen, ebenfalls in Punkten, in der Spalte **Prf. Pkt**. Unter **Zw. St.** steht der *Zwischenstand* in gewichteten Abiturpunkten.
* Es folgen die *mündlichen Prüfungen* als *Bestehensprüfungen* (**MBP**) oder freiwillige Prüfungen (**MFP**). Beraten Sie die betroffenen Schülerinnen und Schüler über mögliche Verbesserungen und Verschlechterungen durch die Prüfungsergebnisse. Legen Sie eine sinnvolle Reihenfolge der mündlichen Prüfungen fest (**MP RF**), die mit möglichst wenigen Prüfungen den größten Erfolg verspricht. In der Spalte **MP Pkt.** werden die Ergebnisse eingetragen.
* Am Ende steht unter **Ges. Erg.** das *Gesamtergebnis*.

::: warning Leistungsdaten holen und Zulassung berechnen löschen Prüfungsergebnisse
Der Reiter Abitur wird nur aktualisiert, wenn Sie **Leistungsdaten holen** – Änderungen in den Leistungsdaten werden nicht automatisch übernommen.

Gleichzeitig gilt:

* **Leistungsdaten holen** überschreibt *alle* Änderungen und Eintragungen im Reiter Abitur, auch schon eingetragene Prüfungsergebnisse. Das gilt auch, wenn Sie die Daten per *Gruppenprozess* holen. Immerhin erscheint vorher eine Warnung, die mit *"OK"* zu bestätigen ist.
* **Zulassung berechnen** löscht eingetragene Prüfungsergebnisse *ohne Warnung*.

Sorgen Sie also dafür, dass *zuerst* alle Leistungsdaten aller Schülerinnen und Schüler aktuell sind, bevor Sie sie holen und die Zulassung berechnen. Sprechen Sie sich im Oberstufen-Team ab, dass danach *niemand* mehr Leistungsdaten holt oder die Zulassung neu berechnet.
:::

### Der linke Bereich

Links bietet der Bereich **Option** zwei Möglichkeiten, automatische Prüfungen zu übergehen:

* Mit **Belegungs- und Zulassungsfehler ignorieren** erzeugen Sie eine Zulassung manuell, sodass auch bei Fehlern Prüfungsergebnisse und Gesamtergebnis berechnet werden können. Anwendungsfälle sind ein mit der Schulaufsicht abgesprochener Einzelfall – SchILD-NRW 3 stellt sich einer Entscheidung der Dezernentin oder des Dezernenten nicht entgegen – oder ein technischer Fehler in den Algorithmen, der die Bearbeitung des Abiturs sonst verhindern oder verzögern würde.
* Mit **2. Fremdsprache in Sek. I manuell geprüft** ignorieren Sie einen Fehler bei der 2. Fremdsprache. Das kam früher bei falsch konfigurierten Fächern vor und sollte mit dem SVWS-Server nicht mehr auftreten; für Einzelfälle lässt sich damit aber eine Blockade umgehen.

Der Schalter **Zulassungsberechnung automatisch** führt bei jedem Holen der Leistungsdaten direkt die *automatische Markierung der Kurse* und die *Zulassungsberechnung* aus. Ob das sinnvoll ist, ist Ansichtssache.

Im Bereich **Projektkurs** holt `Thema ermitteln` das Projektkursthema aus den *fachbezogenen Bemerkungen* der Projektkurs-Halbjahre (siehe Kapitel VIII). Im Regelfall geschieht das für alle per Gruppenprozess.

![Besondere Lernleistung](./graphics/s3_besondere_lernleistung.png "Erkennen Sie eine besondere Lernleistung an.")

Auch eine anerkannte *besondere Lernleistung* wird hier links eingetragen. Standardmäßig steht die Auswahl auf *keine*, und die Eingabefelder sind ausgeblendet. Wählen Sie aus der Liste die Art der besonderen Lernleistung und tragen Sie **Punkte** und *Thema* ein. Derzeit stehen zur Wahl:

* externe bes. Lernleistung
* Projektkurs ist bes. Lernleistung

Wählen Sie, was nach der APO-GOSt zulässig ist.

Unter **Weitere Angaben** stehen das **Abiturjahr** und der betreffende Lernabschnitt. Das Feld wird automatisch gesetzt; setzen Sie es zur Sicherheit einmal per Gruppenprozess.

### Die Auswertung

Im Fuß des Reiters wird die **Auswertung** Schritt für Schritt von *Block I* über *Block II* bis zum *Abitur* befüllt. Diese Zusammenfassungen werden in den Sitzungen des Zentralen Abiturausschusses behandelt.

![Auswertung](./graphics/s3_reiter_abitur_auswertung.png "Sie finden die Auswertung der jeweiligen Abschnitte auf dem Weg zum Abitur in der Fußzeile.")

*Block I* fasst die *eingebrachten Kurse* der Q-Phase in ihrer Gewichtung zusammen. Unten links stehen die bislang erreichte Punktsumme und das Ergebnis der **Zulassung**, die hier auch manuell gesetzt werden kann. Tritt ein Prüfling **freiwillig von der Abiturprüfung zurück**, klicken Sie auf die gleichnamige Schaltfläche (siehe unten).

Die übrigen Felder bleiben zunächst leer. Erst mit den **Prüfungsergebnissen** werden **Defizite** und die weitere **Punktsumme** in *Block II* befüllt.

Mit `Gesamtergebnis berechnen` wird **Abitur bestanden** gesetzt. Ist das Abitur noch nicht bestanden, folgen die **Bestehensprüfungen**; nach jeder klicken Sie erneut auf `Gesamtergebnis berechnen` und sehen den aktuellen Stand.

Zum Schluss steht die Abiturnote unter **Note**. Für die Beratung, etwa ob sich freiwillige Prüfungen lohnen, zeigt **Notensprung ab Punkte**, ab welcher Punktzahl sich die Note verbessern würde.

## Reports

Rund um das Abitur werden verschiedene Reports aus SchILD-NRW 3 genutzt (zum Druck siehe Kapitel VI).

In der **Basisreportsammlung** finden Sie unter *Sek II* Reports zum Abitur: zum Beispiel einen kursweisen *Mantelbogen in A3* für die *verbindliche Festlegung der Abiturfächer*, Zusammenfassungen von *Block I* bzw. *Block I und II* für die erste (Zulassung) und zweite Sitzung des ZAA (Prüfungsergebnisse) sowie eine Schülerliste mit den *Abiturergebnissen*.

![Beispielreports aus der Basissammlung](./graphics/s3_basissammlung_sii.png "Sie finden in der Basisreportsammlung auch Reports um das Abitur.")

Die *offiziellen Reports* für die verschiedenen Phasen des Abiturs sind die **Anlagen** im Zeugnispaket für die Sekundarstufe II (siehe Kapitel IX). Sie reichen vom EF-Zeugnis über die Benachrichtigungen zur Nichtzulassung bis zum Abiturzeugnis.

![Anlagen zu Abitur](./graphics/s3_anlagen_abitur.png "Die Anlagen zum Abitur sind im Zeugnispaket SII enthalten.")

Über die *Zeugniseinstellungen.ini* konfigurieren Sie bei Bedarf das Erscheinungsbild und die Datenquellen der Anlagen, zum Beispiel für Datumsangaben. Viele Einstellungen können im Standard bleiben.

## Download schriftliches Abitur und Fachprüfungsausschüsse

Laden Sie die Aufgaben für die schriftlichen Abiturprüfungen gemäß den Vorgaben in den Anschreiben und E-Mails herunter.

Organisieren Sie die Fachprüfungsausschüsse für das mündliche Abitur. Beachten Sie die Vorgaben für die Prüfenden und die Fristen.

## Prüfungen

Die Ergebnisse der Abiturprüfungen werden laufend in SchILD-NRW 3 im Reiter **Schüler ➔ Abitur** erfasst.

![Abiturprüfungsergebnisse](./graphics/s3_abiturprüfungen.png "In die Spalten für die Abiturprüfungen wurden Ergebnisse eingetragen.")

Nach dem Eintragen bildet `Gesamtergebnis berechnen` die Punktsumme und wertet die Defizite aus. Im Fuß werden alle Prüfungen zusammengefasst – im ersten Beispiel ist das Abitur bestanden:

![Zusammenfassung im Fuß](./graphics/s3_abiturergebnis_bestanden.png "Im Fuß des Reiters findet sich die Zusammenfassung über alle Prüfungen.")

Im zweiten Beispiel reichen Punkte bzw. Defizite nicht für ein Bestehen:

![Ergebnisse im Fuß: Nicht bestanden](./graphics/s3_abiturergebnis_nicht.png "Hier reichen die Prüfungsergebnisse nicht aus.")

### Weitere mündliche Prüfungen

![Mündliche Bestehensprüfungen](./graphics/s3_abitur_bestehensprüfungen.png "Gesetzte Bestehensprüfungen und deren Reihenfolge.")

Ist das Abitur noch nicht bestanden, werden *mündliche Bestehensprüfungen (MBP)* per Haken angesetzt. Im Beispiel ist für die erste Prüfung schon das Ergebnis (*MP Pkt.*) eingetragen.

Legen Sie von Hand die *Reihenfolge (RF)* fest: Zuerst kommen die Prüfungen, in denen die Chancen am besten sind, die notwendigen Punkte zu erreichen oder Defizite auszugleichen. Hier kommt es immer auf den Einzelfall an. Ist das Abitur nach der ersten oder zweiten Bestehensprüfung bestanden, können weitere Prüfungen abgesagt und die MBP-Haken entfernt werden. In der letzten Spalte *(Ges. Erg.)* sehen Sie die jeweils erreichten Wertungspunkte.

Soll eine *freiwillige mündliche Prüfung* abgelegt werden, setzen Sie den Haken ebenfalls von Hand und geben bei Bedarf eine Reihenfolge ein.

::: warning Vorsicht vor Verschlechterungen
Prüfungsergebnisse, die schlechter als die Ausgangsnote ausfallen, können die Abitur-Punktsumme auch verringern. Beraten Sie – gerade bei freiwilligen Prüfungen – taktisch sinnvoll.
:::

## Nichtzulassung, Nichtbestehen und Rücktritt

Die Abiturlaufbahn kann im Prüfungsprozess an zwei Stellen enden:

* Die Zulassung wird nicht erreicht.
* Die Abiturprüfung kann nicht mehr bestanden werden.

Im zweiten Fall kann es vorkommen, dass rechnerisch noch eine Chance über eine mündliche Prüfung besteht, sich ein Prüfling nach einer Beratung wegen der unrealistischen Aussicht aber entscheidet, freiwillig von der Abiturprüfung zurückzutreten.

![Rücktritt von der Abiturprüfung](./graphics/s3_abitur_rücktritt.png "Bei einem freiwilligen Rücktritt vom Abitur nutzen Sie die entsprechende Schaltfläche.")

* Bei einer **Nichtzulassung** steht am Ende von Block I unter *"Zulassung"* ein **Nein**.
* Wird die Prüfung angetreten, aber **nicht bestanden**, steht unter Zulassung ein **Ja** und am Ende von Block II unter *"Abitur bestanden"* ein **Nein**.
* Tritt ein Prüfling **zurück**, klicken Sie im Fuß des Reiters Abitur auf `Freiw. Rücktritt`. *"Abitur bestanden"* bleibt auf **Nein**, und unter **Zulassung** steht nun **Rücktritt**.

Nun ist zu entscheiden, ob der Prüfling die Q2 wiederholen kann und möchte oder ob die Schullaufbahn an Ihrer Schule mit einem Abgang endet. Für alle Fälle – keine Zulassung, Abitur nicht bestanden, Abgang, Abitur bestanden usw. – sind die passenden **Anlagen** aus dem Zeugnispaket zu konfigurieren und zu drucken.

Tragen Sie bei Abgängern unter **Schüler ➔ Schulbesuch** bei **Entlassung von eigener Schule** im Feld **Art des Abschlusses** den höchsten bislang erreichten Abschluss ein, typischerweise die *FHR* oder den *MSA-Q*. Beachten Sie dabei die nach den durchlaufenen Prüfungsordnungen tatsächlich erreichten Abschlüsse.

## Gruppenprozesse

Ist ausschließlich die Q2 als Schülermenge ausgewählt, steht in den Gruppenprozessen der Bereich **Abitur** zur Verfügung. Damit lassen sich die oben beschriebenen Schritte für den ganzen Jahrgang ausführen:

![Gruppenprozesse zum Abitur](./graphics/s3_abitur_gruppenprozesse.png "Die Gruppenprozesse führen durch das Abitur.")

1. Übernehmen Sie nach dem Noteneintrag die *Leistungsdaten* in den Reiter Abitur.
2. Prüfen Sie, ob alle *Projektkursthemen* individuell erfasst sind, und übernehmen Sie sie in den Reiter Abitur.
3. Die Kurse sollten automatisch markiert sein. Um sicherzugehen, starten Sie die Markierung für den ganzen Jahrgang.
4. Kontrollieren Sie die Markierungen individuell und lassen Sie dann die *Zulassung berechnen*. Denken Sie an die Warnung oben: Das löscht vorhandene Prüfungsergebnisse.
5. Mit drei weiteren Gruppenprozessen *geben Sie die Prüfungsergebnisse ein*, nach und nach, sobald sie vorliegen.

![Prüfungsergebnisse per GP eintragen](./graphics/s3_abitur_gp_prüfungsergebnisse.png "Tragen Sie die Prüfungsergebnisse ein.")

Beim Eintragen der Prüfungsergebnisse helfen die Haken zum Anzeigen der LK und Abiturfächer: So zeigen Sie nur die Prüfungen an, deren Ergebnisse gerade vorliegen. Liegen später Ergebnisse eines anderen Kurses vor, setzen Sie die passenden Haken und filtern auf diesen Kurs. Felder ohne Eingabe bleiben unverändert; eine neue Note überschreibt die bisherige. Gespeichert wird mit `In Datenbank übernehmen`.

6. Legen Sie nach den obligatorischen Abiturprüfungen die *mündlichen Bestehensprüfungen* fest.

![Mündliche Bestehensprüfungen per Gruppenprozess festlegen](./graphics/s3_abitur_gp_mdl_prüfungen.png "Berechnen Sie das Ansetzen von Bestehensprüfungen.")

Hier ist nichts einzustellen; am Ende wird für jede Schülerin und jeden Schüler eine Zusammenfassung angezeigt. Kontrollieren Sie die Bestehensprüfungen individuell und legen Sie im Reiter Abitur die Reihenfolge fest. *Freiwillige mündliche Prüfungen* legen Sie immer individuell im Reiter Abitur an.

7. Berechnen Sie zum Ende des Abiturprozesses das Gesamtergebnis für alle.
8. Zusatzdaten wie ein erreichtes Latinum können Sie zu einem beliebigen Zeitpunkt nach dem Ende der Noteneintragung setzen.
9. Setzen Sie für alle Abiturientinnen und Abiturienten das Statistikdatum des Abiturs. Dieser Schritt wird leicht vergessen und kann auch schon früh erfolgen.

## Zeugnisdruck Abitur

Drucken Sie die Zeugnisse wie in Kapitel IX beschrieben. Konfigurieren Sie vorher die Zeugniseinstellungen.ini für alle Anlagen. Meist ist es sinnvoll, möglichst viele Angaben (Abschlussdatum, Zeugnisdatum usw.) aus der Datenbank holen zu lassen.

1. Drucken Sie zuerst die Zeugnisse der Abiturientinnen und Abiturienten. Mit dem Gruppenprozess *Zeugnisse drucken und Schüler ausschulen* werden Entlassdatum und Status **Abschluss** automatisch gesetzt. Drucken Sie ohne diesen Gruppenprozess, setzen Sie vorher per Gruppenprozess das Entlassdatum und nach dem Druck den **Status** auf **Abschluss**.
2. Gehen Sie mit den Abgängern genauso vor. Wählen Sie je nach Zeitpunkt (Nichtzulassung oder Nichtbestehen der Abiturprüfung) die richtige Anlage und setzen Sie den Status anschließend auf **Abgang**.

Archivieren Sie die Zweitschriften der Abschluss- und Abgangszeugnisse, wie in Kapitel IX unter „Archivierung“ beschrieben.

### Digitale Kopien nach dem Ausschulen

Wollen Sie anschließend digitale Kopien in die Dokumentenablage oder ein in SchILD-NRW 3 eingerichtetes Zeugnisarchiv legen, wiederholen Sie den Druck über die Reportverwaltung. Dazu wählen Sie die ausgeschulten Personen über **Auswahl ➔ Schülerfilter** erneut aus: Stellen Sie in den **Individualdaten I** den aktuellen Lernabschnitt ein und wählen Sie den Jahrgang Q2. So erhalten Sie Abiturientinnen, Abiturienten und Abgänger wieder im Schülercontainer. Müssen Sie nach der Abschlussart unterscheiden, filtern Sie zusätzlich über den Reiter **Lernabschnitt/Leistungsdaten**.

Starten Sie dann den Druck der Anlagen erneut.

![Wählen Sie die Art des Drucks](./graphics/s3_abitur_digitalesdrucken.png "Wählen Sie die Art des Drucks.")

Wählen Sie wie gewohnt die *ausgewählte Person*, die *angehakte Gruppe* oder *die ganze Gruppe* und als Ziel *nur Archivierung (in Dokumentenverwaltung)* oder *Archivierung in Zeugnisarchiv*. Beachten Sie die Löschfrist der Dokumentenverwaltung (Kapitel IX).
