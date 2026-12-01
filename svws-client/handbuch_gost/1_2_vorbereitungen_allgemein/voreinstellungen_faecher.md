# Fächer einrichten und prüfen

Korrekt definierte Fächer sind die Grundlage dafür, dass die Algorithmen für Laufbahnen, Zulassungen und Prüfungen funktionieren. Überflüssige Fächer zu entfernen oder auszublenden schafft Übersicht und verhindert Fehler im laufenden Betrieb. Bereinigen Sie daher in Datenbanken mit gewachsenem Bestand die Fächer nach den jeweils aktuellen Anforderungen.

## Fächer

Die Fächer bearbeiten Sie im Fächerkatalog des SVWS-Clients oder von SchILD-NRW 3 und markieren sie dort per Haken ✔ als *"Fach der Oberstufe"*. Die Einstellungen der Oberstufenfächer für einzelne Abiturjahrgänge gibt es nur im SVWS-Client; sie werden in Kapitel II beschrieben.

![Grundlagen der Fächer](./graphics/client_facher.png "Stellen Sie die Basisdaten eines Faches ein.")

Zu den Basisdaten eines Faches gehören das Kürzel und die Bezeichnungen in der Schule und auf Zeugnissen. Hier ist unbedingt die korrekte **ASD-Bezeichnung** zu setzen.

Aktuelle Details finden Sie in den Schlüsseltabellen und Eintragungshilfen der ASD-Statistik von IT.NRW. Diese Dateien stehen auf der [Webseite für Schulverwaltungssoftware](https://svws.nrw.de) im Bereich zur Statistik. Dort ist auch aufgelistet, als welches Fach Projektkurse anzulegen sind oder wie ein neues Fach einzupflegen ist.

## Eigenschaften der Fächer

Als Nächstes sind die Detaileinstellungen durchzugehen:

![Details zu den Fächern](./graphics/client_facher_details.png "Stellen Sie die Details ein. Achten Sie besonders bei Fremdsprachen auf korrekte Einstellungen!")

* Das Fach muss ein **Fach der Oberstufe** sein. Alle Fächer der Oberstufe stehen für die Laufbahnwahl zur Verfügung und können für bestimmte Abiturjahrgänge aktiviert werden.
* Setzen Sie den Haken bei **Ist prüfungsordnungsrelevant**, sobald das Fach in der Laufbahnplanung berücksichtigt werden soll. Dieser Haken ist zum Beispiel bei den *Vertiefungskursen* zu setzen, damit deren Stunden in der Belegung angerechnet werden.
* Sehr wichtig ist die Markierung ✔ **Neu einsetzende Fremdsprache**: Sie wird benötigt, um die Belegungspflichten für Fremdsprachen automatisch zu prüfen. Ohne den Haken lässt sich die Sprache zwar wählen und alles sieht in Ordnung aus, es werden aber unerklärliche Belegungsfehler gemeldet.
* Ebenso ist bei allen Fremdsprachen die Markierung ✔ **Ist eine Fremdsprache** zu setzen, damit das Fach korrekt als Fremdsprache erkannt wird.
* Die Haken *Nachprüfung erlaubt* und *Schriftliches Fach für Zentrale Klausuren* beziehen sich hauptsächlich auf die Sekundarstufe I und derzeit auf die ZP10.
* Oberstufenfächer sind grundsätzlich beim **Holen von angeschlossenen Fächern** zu berücksichtigen.
* Fächer, die zwar in der Datenbank verbleiben sollen – etwa weil sie noch in alten Leistungsdaten vorkommen –, aber nicht mehr gebraucht werden, stellen Sie durch Entfernen des Hakens bei **☐ Sichtbar** auf *"nicht sichtbar"*. Das können zum Beispiel Sprachen sein, die an der Schule nicht mehr angeboten werden, oder Fächer, die nach einer neuen Prüfungsordnung oder mit altem ASD-Kürzel nicht mehr verplant werden.

## Fremdsprachen

### Bezeichnung der Fremdsprachen

Fremdsprachen sind in ihrem ASD-Kürzel immer zweistellig: Der erste, große Buchstabe gibt die Sprache an, dann folgt der Jahrgang, in dem sie beginnt. Für *"Italienisch ab Jahrgang 7"* wäre das *"I7"*, für *"Spanisch ab Jahrgang 9"* entsprechend *"S9"*.

Für die in der EF neu einsetzende Fremdsprache wird immer der Jahrgang *"0"* gewählt, der neue Spanischkurs wäre damit *"S0"*.

Die Ausnahme ist *"Englisch"*, das immer nur *"E"* heißt. Ein eventuelles "E5" ist falsch und wird von den Algorithmen nicht erkannt.

:::tip Nutzen Sie das ASD-Kürzel als internes Fachkürzel
In der Praxis hat es sich bewährt, als internes Kürzel direkt das ASD-Kürzel zu verwenden. So lassen sich Fehler leichter finden oder gleich vermeiden.

Gleichen Sie in jedem Fall die vorhandenen ASD-Kürzel mit dem Soll-Zustand ab. Mitunter finden sich interne Kürzel, die von den ASD-Kürzeln abweichen und so zu Verwechslungen führen.
:::

### Fortgeführte Fremdsprachen

Bieten Sie nur die an Ihrer Schule vorhandenen fortgeführten Fremdsprachen als Fach an.

Ein Beispiel: Ein Schüler kommt von einer anderen Schule (aus einem anderen Bundesland oder Land) und hat Spanisch nicht wie bei Ihnen ab Jahrgang 7 (*"S7"*), sondern erst ab Jahrgang 8 (*"S8"*) belegt. In der GOSt zählt dieses Fach ganz normal als "Spanisch, fortgeführt". Legen Sie dafür ein eigenes Fach *"S8"* an und tragen es in der Laufbahnplanung ein, haben Sie zwei fortgeführte Spanisch-Fächer. Bei der späteren **Blockung der Kurse** werden dann auch Kurse für zwei Fächer angelegt – einmal für Ihre S7-Schülerinnen und -Schüler und einmal für die mit S8 –, die sich nicht ohne Weiteres zusammenführen lassen.

Erfassen Sie solche Schülerinnen und Schüler daher anders: Legen Sie *kein Fach "S8"* an, sondern tragen Sie sie normal mit *"S7"* ein und setzen über die **Sprachenfolge** den Beginn der Sprache auf *"Jahrgang 8, 1. Halbjahr"* (siehe Kapitel III).
