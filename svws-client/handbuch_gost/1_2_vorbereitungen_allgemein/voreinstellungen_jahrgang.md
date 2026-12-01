# Konfigurieren von Abiturjahrgängen

Damit Schülerinnen und Schüler ihre Laufbahnen wählen können, müssen die Rahmenbedingungen ihres Abiturjahrgangs konfiguriert werden. Die Reihenfolge ist dabei wichtig:

1. In der **Allgemeinen Vorlage** stellen Sie die **Fächer** ein, die grundsätzlich angeboten werden.
2. Ebenfalls in der **Allgemeinen Vorlage** füllen Sie den Beratungsbogen im **Tab Beratung** vor.
3. Erst dann erzeugen Sie den konkreten **Abiturjahrgang** und passen ihn an.

Die Allgemeine Vorlage für die Beratung wird nämlich nur in Abiturjahrgänge übernommen, die *nach* dem Ausfüllen der Vorlage erzeugt werden. Ebenso werden spätere Änderungen an der Allgemeinen Vorlage nicht automatisch in schon erstellte Jahrgänge übernommen.

Weiterführende Einstellungen beschreiben die Artikel zur **App Oberstufe** (Tabs Fächer und Beratung) in der Dokumentation zum SVWS-Client.

## Allgemeine Vorlage: Fächer

Öffnen Sie die **App Oberstufe**. Es öffnet sich direkt der **Tab Fächer**.

![App Obererstufe mit Jahrgangsauswahl](./graphics/client_appoberstufe.png "Die App Oberstufe mit der Jahrgangsauswahl links.")

In der Auswahlliste links sehen Sie die **Allgemeine Vorlage**, die übernommen wird, wenn Sie mit dem `Plus +` einen neuen Abiturjahrgang erzeugen. Darunter stehen die schon erzeugten **Abiturjahrgänge**.

Oben links können Sie den *aktuellen Lernabschnitt* wählen. Dadurch ändert sich die Einordnung der vorhandenen Abiturjahrgänge als Stufe *10, EF, Q1 oder Q2*. Das ist zum Beispiel nützlich, um für den *zukünftigen Lernabschnitt* die richtigen Stufenbezeichnungen zu sehen.

Wählen Sie die **Allgemeine Vorlage** aus.

![Allgemeine Vorlage für die Fächer](./graphics/client_appoberstufe_faecher1.png "Die Allgemeine Vorlage für die Fächer.")

Im Screenshot ist zu sehen, dass es für Deutsch und Englisch LKs geben soll, während die ab Jahrgang 7 einsetzenden Sprachen nur bis zur EF gewählt werden können. Musik wird auch als LK angeboten, Kunst hingegen nur als GK. Der instrumentalpraktische Grundkurs steht nach der Allgemeinen Vorlage erst einmal gar nicht zur Wahl. Spanisch S0 ist als neu einsetzende Fremdsprache markiert.

![Projektkurse](./graphics/client_appoberstufe_faecher_projektkurse.png "Einstellungen für Projektkurse werden in der Allgemeinen Vorlage vorgenommen.")

Im konkreten Abiturjahrgang sind fast alle Einstellungen noch anpassbar. Für Projektkurse gilt jedoch: Die *Stundenzahl* und die *ein bis zwei Leitfächer* werden nur in der **Allgemeinen Vorlage** global für alle Jahrgänge definiert. Denken Sie auch daran, Projektkurse in Halbjahren zu sperren, in denen sie nicht stattfinden.

In den Bereichen **Unzulässige Kombinationen** und **Geforderte Kombinationen** können Fächer mit einer Kursart gegenüber anderen Fächern mit einer Kursart gefordert oder ausgeschlossen werden.

![Unzulässige/geforderte Kombinationen](./graphics/client_appoberstufe_faecher_kombinationen.png "Legen Sie geforderte und unzulässige Kurs-Kombinationen fest.")

Im Beispiel schließen sich KR, ER und Philosophie gegenseitig aus. Schließt KR das Fach ER aus, gilt das auch umgekehrt – Sie müssen die andere Richtung nicht extra anlegen. Als geforderte Kombination wird im Beispiel ein Physik-LK an einen Mathematik-LK gekoppelt.

![Welche ZK werden angeboten?](./graphics/client_appoberstufe_faecher_zks.png "Stellen Sie die angebotenen Zusatzkurse ein.")

Aktivieren oder deaktivieren Sie die angebotenen Zusatzkurse. Auch Zusatzkurse lassen sich als *geforderte* und/oder *unzulässige Kombinationen* einstellen.

## Allgemeine Vorlage: Beratung

Um den Beratungsprozess zu entlasten, können Sie den Wahlbogen vorausfüllen. Auch hier wird zuerst die **Allgemeine Vorlage** erstellt, die anschließend für jeden Abiturjahrgang angepasst werden kann.

![Beratung allgemeine Vorlage](./graphics/client_beratung_allgemeinevorlage.png "Füllen Sie die Allgemeine Vorlage im Tab Beratung aus.")

Zum Beispiel können Sie allen Schülerinnen und Schülern schon *Sport als mündlichen GK* oder *Englisch schriftlich* eintragen; im Beispiel ist auch Mathematik schon gewählt. Abweichungen werden später in den individuellen Wahlbögen vorgenommen.

Klicken Sie in jeder Fachzeile in die Spalte des Lernabschnitts, um ein M oder S einzustellen. In der Qualifikationsphase werden die Einstellungen bei einem Klick auf Q1.1 automatisch in die übrigen Halbjahre übernommen.

Das Fenster entspricht dem Wahlbogen der Laufbahnplanung, die in Kapitel IV ausführlich beschrieben wird: Rechts werden Fehler angezeigt, unten die Stundensummen. Da die Vorlage nicht vollständig ausgefüllt ist, bleiben hier naturgemäß viele Fehler stehen.

## Abiturjahrgang erzeugen und anpassen

Sind Fächer und Beratung in der Allgemeinen Vorlage eingestellt, erzeugen Sie mit dem `Plus +` den Abiturjahrgang. Alle Einstellungen der Allgemeinen Vorlage werden übernommen und können nun für diesen Jahrgang angepasst werden:

* Typischerweise wird verändert, ob ein Fach zusätzlich oder nicht mehr als LK wählbar ist.
* Wählen Sie die Projektkurse ab, die in diesem Jahrgang nicht angeboten werden.
* Passen Sie bei Bedarf die geforderten und unzulässigen Kombinationen für diesen Jahrgang an.

In der Beratungsvorlage des Jahrgangs setzen Sie außerdem die **Beratungslehrkräfte** für diesen Jahrgang ein.

![Beratungslehrkräfte eines Jahrgangs setzen](./graphics/client_beratung_jahrgang_bl.png "Definieren Sie auch die Beratungslehrer.")

Legen Sie bei Wunsch noch einen **Mailtext** fest, falls Beratungsbögen per E-Mail versandt werden sollen.

:::tip Nun kann gewählt werden
Nachdem ein Abiturjahrgang eingestellt wurde, können die Schülerinnen und Schüler ihre Kurswahlen vornehmen.
:::

Das Handbuch geht in **Kapitel III – Vorbereiten eines Jahrgangs** weiter. Dort wird sichergestellt, dass die Schülermenge des Jahrgangs aktuell ist und die Sprachenfolgen stimmen.
