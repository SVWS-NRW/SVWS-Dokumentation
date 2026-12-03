# Leistungsdaten einholen

Die **Leistungsdaten** einer Schülerin oder eines Schülers sind die in einem Lernabschnitt zugeordneten Fächer mit ihren Kursen und Lehrkräften. Vollständig sind sie, wenn auch **Noten**, **Fehlstunden** und weitere Bemerkungen eingetragen sind. Dafür gibt es drei Wege:

* individuell für jede Person im SVWS-Client oder in SchILD-NRW 3,
* kursweise über Gruppenprozesse bzw. das Notenmodul,
* über den **SVWS-WebNotenManager (WeNoM)**, mit dem Lehrkräfte ihre Noten von einem beliebigen Ort aus eintragen.

Dieses Kapitel beschreibt zuerst die Vorbereitung, dann die Erfassung im SVWS-Client und im WeNoM. Es folgen die Erfassung in SchILD-NRW 3, Zeugnisbemerkungen und Projektkurse, die Prüfung der Fachhochschulreife und schließlich die Leistungsübersichten für die Konferenz.

## Vorbereitung

::: tip Kontrollieren Sie den Datenbestand
Prüfen Sie vor dem Notenprozess, ob der Datenbestand aktuell ist. Mitunter wechseln Schülerinnen und Schüler einen Kurs, zu Schuljahresbeginn wurden noch Fehler in der Kurszuweisung korrigiert, oder es gab Lehrkraftwechsel. Ist der Datenbestand nicht aktuell, landen Kurse in den Notenmodulen bei den falschen Lehrkräften, und ein korrekter Noteneintrag ist nicht möglich. Prüfen Sie auch die Kursarten (GKM, GKS) und eventuell umgewählte Abiturfächer.
:::

::: tip Wie viel Zeit benötigen Sie?
Überlegen Sie, wie viel Zeit Sie brauchen, um die eingetragenen Noten für Konferenzen oder Zulassungen zu verarbeiten und fehlende Noten einzufordern. Reichen zwei Werktage oder sollten es besser vier sein? Es kann sinnvoll sein, den Eintragungszeitraum um einen Werktag zu verkürzen und diesen Tag selbst zur Verfügung zu haben.
:::

::: tip Welche anderen Daten sollen aufgenommen werden?
Stellen Sie sicher, dass die gewünschten **Bemerkungen** rechtzeitig eingetragen werden. Wer trägt **außerunterrichtliches Engagement** ein? Woher kommt die Information, wer sich in der Schülervertretung engagiert hat? Welche weiteren Informationen sollen auf die Zeugnisse, und wer holt sie rechtzeitig ein und trägt sie in SchILD-NRW 3, im WeNoM oder im SVWS-Client ein?

Für all diese Bemerkungen können Sie *Floskeln* definieren, die auch an den WeNoM übertragen werden.
:::

Legen Sie außerdem fest, wie **Fehlstunden** erfasst werden – als Gesamtsumme oder fachbezogen. Das wird in SchILD-NRW 3 eingestellt; siehe den folgenden Artikel „Eintrag von Leistungsdaten über SchILD-NRW 3“.

### Globale Einstellungen in SchILD-NRW 3

Unter **Verwaltung ➔ Einstellungen ➔ Globale Einstellungen** aktivieren Sie im Bereich **Ansicht** zwei Spalten, die für die Oberstufe nützlich sind:

* **Quartalsnoten**, wenn Sie diese bei den Leistungsdaten anzeigen und erfassen möchten,
* das **Fachbezogene Bemerkungsfeld**, das Sie zum Erfassen der Projektkursthemen benötigen (siehe „Zeugnisbemerkungen, Versetzungsberechnungen und Projektkurstitel“).

![Aktivieren Sie Quartalsnoten und das fachbezogene Bemerkungsfeld](./graphics/schild3_pjk_fachbez_aktivieren.png "Aktivieren Sie in den globalen Einstellungen Quartalsnoten und das fachbezogene Bemerkungsfeld.")

::: tip Höhere Rechte
Für die globalen Einstellungen werden hohe SchILD-Rechte benötigt. Reichen Ihre Rechte nicht aus, bitten Sie Ihre SchILD-Administration, diese Einstellungen einmalig zu aktivieren.
:::

## Eintragungen über den SVWS-Client

### Eintragen individueller Noten

In der **App Schüler** tragen Sie im **Tab Lernabschnitte** die Noten direkt in die Spalten *Quartalsnote* und *Note* ein.

### Das lokale Notenmodul

Über die **App Noten** können Sie dieselbe Oberfläche wie im SVWS-WebNotenManager nutzen, indem Sie unter **Serververbindungen** das **Lokale Notenmodul** wählen. Es läuft ohne weitere Konfiguration direkt im SVWS-Client.

![Wahl lokales Notenmodul](./graphics/client_noten_lokalesnotenmodul.png "Wählen Sie das lokale Notenmodul.")

Stellen Sie anschließend ein, welche Daten für welche Jahrgänge erfasst werden sollen:

![Konfiguration der Jahrgänge](./graphics/client_noten_konfiguration.png "Konfigurieren Sie, welche Daten eingetragen werden sollen.")

Im Screenshot wurde nach *Jahrgang* gruppiert. Dadurch werden alle Klassen der Sekundarstufe I ausgeblendet, und nur die Jahrgänge bleiben stehen. Für EF und Q1 wurde das Einsammeln der Quartalsnoten gewählt. Andere Daten wie Zeugnisbemerkungen sind zum Quartal uninteressant und werden nicht zur Eingabe angeboten. Teilleistungen sollen erfasst werden.

![Eintragen von Noten](./graphics/client_noten_eintragen.png "Wählen Sie in der App Noten einen Kurs.")

Über **Noteneingabe** wählen Sie einen Kurs und tragen die konfigurierten **Leistungsdaten** ein – im Beispiel Quartalsnoten und Mahnungen.

![Eintragen der gewünschten Daten](./graphics/client_noten_leistungsdaten.png "Tragen Sie die gewünschten Daten ein.")

*Mahnungen* sind in der Oberstufe so nicht vorgesehen; die Oberstufenkoordination hat sich im Beispiel aber entschieden, sie für Beratungsprozesse zu ermöglichen. Außerdem ist die Eingabe von **Teilleistungen** freigeschaltet, in der GOSt zum Beispiel SoMi- oder Klausurnoten (SM1, SM2, K1, K2, ...). Diese Einstellungen dienen nur als Beispiel.

Die genaue Bedienung beschreiben die Artikel zur **App Noten** und zum **SVWS-WebNotenManager** in der Dokumentation zum SVWS-Client.

Teilleistungen werden in einem Artikel dieses Kapitels ausgeführt.

## Erfassen der Noten über den SVWS-WebNotenManager

Installation und Grundkonfiguration des WeNoM gehören nicht zu Ihren Aufgaben, sondern zu denen der Schulträger-IT und der schulischen Schulverwaltungs-Administration. Müssen Sie den WeNoM selbst installieren und verwalten, nutzen Sie die Supportangebote im Forum oder Ihre Fachberatung.

### Jahrgänge einstellen

Ihre Aufgabe als Oberstufenkoordination beginnt damit, für Ihre Jahrgänge einzustellen, welche Daten eingetragen werden sollen.

![Notenserver wählen](./graphics/client_wenom_anwählen.png "Wählen Sie Ihren Notenserver. Der Name kann abweichen.")

Wählen Sie in der **App Noten** Ihren WebNotenManager aus; sein Name unterscheidet sich von Schule zu Schule. Daneben sehen Sie immer das oben beschriebene *Lokale Notenmodul*. Die übrigen Einstellungen funktionieren genauso wie dort.

![Einstellen der Jahrgänge](./graphics/client_noten_jahrgänge_einstellen.png "Stellen Sie Ihre Jahrgänge ein.")

Im Beispiel wurden EF und Q1 für die Noteneingabe geöffnet und ein **Startdatum** und **Enddatum** gesetzt. Bis auf die Quartalsnoten wurden alle Einträge und Spalten zur Ansicht und Eingabe geöffnet.

::: tip Teilleistungen
Unten rechts ist zu sehen, dass für die Sekundarstufe II bislang keine Teilleistungen definiert wurden. Sind welche definiert, können sie hier für den Noteneintrag gewählt werden. Wie Teilleistungen eingerichtet werden, beschreiben die Dokumentationen zum SVWS-Client und zu SchILD-NRW 3.
:::

### Daten mit dem WeNoM synchronisieren

::: tip Dienstliche E-Mail-Adressen müssen vorliegen
Jeder Lehrkraft muss eine **dienstliche E-Mail-Adresse** zugeordnet sein. Mit ihr als Benutzername und dem eigenen Kennwort melden sich die Lehrkräfte beim WeNoM an.
:::

![Synchronisieren der Daten](./graphics/client_noten_synchronisieren.png "Gleichen Sie die Daten auf dem WebNotenManager und dem SVWS-Client im Verwaltungsnetz ab.")

Die Einstellungen und Daten müssen nun von Ihrem SVWS-Server im Verwaltungsnetz auf den WeNoM übertragen werden, der auf einem externen Server läuft. Klicken Sie im **Tab Synchronisation** auf `Hochladen`. Dabei werden die Lehrkraftzugänge mit ihren Initialkennwörtern, die Kurse und Ihre Einstellungen auf den WeNoM übertragen.

![Zugangsdaten exportieren](./graphics/client_noten_zugangsdaten_exportieren.png "Sie können über die App Noten die Zugangsdaten exportieren.")

Teilen Sie den Lehrkräften die Adresse des WeNoM und ihre Initialkennwörter mit. Diese exportieren Sie in der **App Noten** im Bereich **Administration ➔ Zugangsdaten** über den CSV-Export in der Kopfzeile und bereiten sie mit einer Tabellenkalkulation wie MS Excel oder LibreOffice Calc auf. Alternativ drucken Sie sie direkt mit `Zugangsdaten drucken`. Geben Sie den Lehrkräften gegebenenfalls die Handreichung aus dem WeNoM-Handbuch der SVWS-Dokumentation mit.

Die Lehrkräfte können nun ihre Daten eintragen.

Um einen Zwischen- oder Endstand zurück in Ihren SVWS-Server zu holen, klicken Sie auf `Herunterladen`. Auch die verschiedenen **Bemerkungen** lassen sich auf diesem Weg erfassen.

::: tip Die neuesten Einträge werden behalten
Wurden Daten zwischenzeitlich sowohl im Verwaltungsnetz als auch im WeNoM geändert, wird anhand eines Zeitstempels der jeweils neueste Eintrag übernommen.
:::

::: tip Das Ende des Noteneintrags sollte eindeutig sein
Setzen Sie ein Enddatum oder sperren Sie den Noteneintrag zum Ende des Zeitraums. Sonst können "verspätete" Noten nach der letzten Synchronisierung eingetragen werden und bleiben unberücksichtigt.
:::

Sollen nach dem Noteneintrag alle Daten auf dem WeNoM entfernt werden, klicken Sie auf `Den Löschdialog öffnen...`. Dort wählen Sie, ob nur die Daten des Lernabschnitts (Sek I und Sek II) oder auch alle Benutzerdaten, also die Lehrkräfte, gelöscht werden.

---

Für das Nachtragen von Noten und Fehlstunden, das Setzen von Konferenz- und Zeugnisdatum und weitere Gruppenprozesse fahren Sie mit dem Artikel zum Eintrag über SchILD-NRW 3 fort.
