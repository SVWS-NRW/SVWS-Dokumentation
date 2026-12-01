# Eintrag von Leistungsdaten über SchILD-NRW 3

SchILD-NRW 3 bietet nützliche Funktionen zum Ein- und Nachtragen von Noten und Fehlstunden. Der individuelle Noteneintrag ist im SVWS-Client vergleichbar, und kursweise lassen sich Noten auch über das lokale Notenmodul erfassen. Je nach Fall lohnen sich aber die Gruppenprozesse von SchILD-NRW 3. Außerdem werden hier Konferenz- und Zeugnisdatum gesetzt. Alle Details beschreibt die Dokumentation zu SchILD-NRW 3; dieser Artikel gibt einen Überblick.

## Fehlstunden: Gesamtsumme oder fachbezogen

Entscheiden Sie zuerst, wie **Fehlstunden in der Sek II** erfasst werden:

* **als Gesamtsumme** – sie erscheint dann unter **Schüler ➔ Akt. Halbjahr ➔ Allgemeine Angaben**, oder
* **fachbezogen** – dann stehen die Fehlstunden in der Zeile jedes Kurses.

Den Modus stellen Sie unter **Verwaltung ➔ Einstellungen ➔ Fächer, Noten** bei **Eingabemodus** ein.

![Fehlstundensummen einstellen](./graphics/schild3_fehlstundensummen_konfigurieren.png "Stellen Sie ein, wie Fehlstundensummen erfasst werden sollen.")

Manche Schulen verwenden externe (Online-)Schulverwaltungssoftware oder digitale Klassen- und Kursbücher, in denen Fehlstunden und Entschuldigungen erfasst und am Ende exportiert werden können. Ob Sie diese Daten übernehmen oder ob die Fachlehrkräfte die Summen selbst in ein Notenprogramm eintragen, ist schulintern abzusprechen – danach richtet sich der Eingabemodus.

::: warning Fehlstundensummen neu berechnen
Erfassen Sie Fehlstunden **fachbezogen**, müssen die Summen in den **Allgemeinen Angaben** über den Gruppenprozess **Gruppenprozesse ➔ Noten/Zeugnisvorbereitung ➔ Fehlstunden-Summen autom. berechnen** gebildet werden. Führen Sie ihn jedes Mal erneut aus, wenn fachbezogene Fehlstunden nachgetragen oder nachträglich entschuldigt wurden. Ein vergessenes Neuberechnen ist eine häufige Fehlerquelle.
:::

## Individueller Eintrag

![Wählen Sie in SchILD-NRW 3 eine Schülergruppe aus](./graphics/schild3_auswahl_schülergruppe.png "Wählen Sie in SchILD-NRW 3 eine Schülergruppe aus.")

Wählen Sie Ihren Jahrgang aus – im Beispiel die Q1 – und bestätigen Sie mit dem **Haken ✔**.

Verwalten Sie **externe Schülerinnen und Schüler** in Ihrer Datenbank mit, beachten Sie den Filter **Status**: Wählen Sie Status **Aktiv** und **Extern**, werden auch die Externen ausgewählt.

![Schüler Leistungsdaten](./graphics/schild3_schüler_leistungsdaten.png "Tragen Sie individuelle Leistungsdaten ein.")

Unter **Schüler ➔ Akt. Halbjahr ➔ Leistungsdaten** finden Sie die *Lernabschnitte* mit den Fächern bzw. Kursen und können **Noten**, **Fehlstunden** und **unentschuldigte Fehlstunden** eintragen. Die Noten lassen sich auch als **Punkte** darstellen.

::: tip Abiturfächer
Auch die **Abiturfächer** können hier eingetragen werden. Üblicherweise werden sie jedoch über die Laufbahnplanung im SVWS-Client verwaltet und beim Übertragen der Blockung automatisch gesetzt. Technisch lassen sie sich in SchILD-NRW 3 weiterhin ändern.
:::

## Eintrag über Gruppenprozesse

In der Praxis werden Noten oder Fehlstunden häufig kursweise nachgetragen. Im folgenden Screenshot wurde die Q1 vorausgewählt, sodass die Gruppenprozesse für diese Schülergruppe ausgeführt werden.

![Gruppenprozesse zum Noteneintrag](./graphics/schild3_gruppenprozesse_noten.png "Die Gruppenprozesse für das Erfassen von Noten.")

Im Bereich **Noten/Zeugnisvorbereitung** gibt es mehrere interessante Gruppenprozesse.

### Noten, Mahnungen und Fehlstunden

Der Gruppenprozess **Noten, Mahnungen und Fehlstunden eingeben** eignet sich, um nachgelieferte Daten kursweise einzutragen – etwa wenn eine Lehrkraft verspätet liefert oder es beim Erfassen technische oder personelle Probleme gab.

Wählen Sie nach dem Start zuerst den **Lernabschnitt**, in dem Daten eingetragen werden sollen.

![GP Noten, Mahnungen, Fehlstunden](./graphics/schild3_gruppenprozesse_notenkursweise.png "Tragen Sie Daten kursweise nach.")

Filtern Sie dann auf ein **Fach** oder einen **Kurs** – im Beispiel auf *D-GK2* – und geben Sie die Daten ein. Was Sie nicht eingeben, bleibt unverändert. Sie können also nur für einzelne Schülerinnen und Schüler Noten nachtragen oder nur nachgelieferte Fehlstunden (FS und FSU) ergänzen.

![Übernehmen oder Abbrechen](./graphics/schild3_gruppenprozesse_noten_übernehmen.png "Übernehmen Sie Ihre Änderungen.")

`In Datenbank übernehmen` speichert Ihre Eingaben, `Abbrechen` beendet den Gruppenprozess ohne Übernahme.

### Konferenz- und Zeugnisdatum setzen

Sehr wichtig ist der Gruppenprozess **Konferenz- und Zeugnisdatum setzen**. Erscheint beim Zeugnisdruck das Standarddatum *"1899"*, wurde eines der Daten (Konferenzdatum, Zeugnisdatum, Abgangsdatum, ...) vergessen. Wählen Sie die Schülergruppe aus, starten Sie den Gruppenprozess, setzen Sie die Daten und bestätigen Sie mit `OK`.

![Konferenz- und Zeugnisdatum setzen](./graphics/schild3_gruppenprozesse_konferenzundzeugnisdatum.png "Setzen Sie das Konferenz- und Zeugnisdatum der gewählten Lerngruppe.")

### Weitere Gruppenprozesse

* **Fächer ohne Noten suchen** ist nützlich, wenn Sie in einem Lernabschnitt nur einmal Noten erfassen. Wurden zuvor schon Noten eingetragen (etwa Quartalsnoten), werden nicht aktualisierte Noten nicht gefunden.
* **Fächer ohne Lehrkraft suchen** findet fehlende Zuordnungen. Häufiger ist in der Praxis aber eine *falsche* Lehrkraft nach einem nicht nachgetragenen Lehrkraftwechsel – dabei hilft dieser Gruppenprozess nicht.
* **Fehlstunden-Summen manuell eingeben** trägt Gesamtsummen bequem in die **Allgemeinen Angaben** der Schülergruppe ein.
* **Fehlstunden-Summen autom. berechnen** bildet die Summen aus fachbezogen erfassten Fehlstunden (siehe oben).

---

Fahren Sie nun mit dem Artikel zu Zeugnisbemerkungen, Versetzungsberechnungen und Projektkursen fort.
