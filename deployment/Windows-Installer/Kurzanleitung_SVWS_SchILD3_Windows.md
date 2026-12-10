# Kurzanleitung: SVWS-Server und SchILD-NRW 3 unter Windows installieren

## Oberstufenlaufbahnplanung an Ihrer Schule einrichten

Mit dieser Anleitung installieren Sie die Schulverwaltungssoftware auf einem Windows-Rechner und übernehmen Ihre bisherige SchILD-NRW-2-Datenbank. Anschließend können Sie mit der Oberstufenlaufbahnplanung beginnen.

Die Anleitung beschreibt eine **Einzelplatzinstallation** auf einem schulischen Verwaltungsrechner. Für die Nutzung an mehreren Arbeitsplätzen wenden Sie sich bitte an Ihre IT.

## 1. Was benötigen Sie?

- Einen Windows-11-Rechner (64 Bit), empfohlen mit 16 GB Arbeitsspeicher und ausreichend freiem Speicherplatz.
- Administratorrechte für die Installation.
- Eine Internetverbindung zum Herunterladen der Programme oder die Installationsdateien auf einem geeigneten Datenträger.
- Eine aktuelle Kopie Ihrer bisherigen Schuldatenbank als `.mdb`-Datei. Diese erhalten Sie gegebenenfalls von Ihrem IT-Dienstleister, auch wenn Sie SchILDzentral verwenden.
- Ihre bisherigen persönlichen SchILD-Anmeldedaten.

> **Wichtig:** Verwenden Sie ausschließlich einen für die Verarbeitung von Schülerdaten zugelassenen Rechner im geschützten Verwaltungsnetz. Stimmen Sie die Installation mit Ihrer zuständigen IT ab. Bewahren Sie die ursprüngliche Datenbank unverändert und sicher auf. Änderungen in der neuen Datenbank werden nicht automatisch in die bisherige Datenbank übernommen.

## 2. Programme herunterladen

Öffnen Sie die folgenden Downloadseiten. Die Links führen jeweils zur aktuellen stabilen Veröffentlichung.

| Programm | Downloadseite | Benötigte Datei |
| --- | --- | --- |
| SVWS-Server | [Aktuelle Version herunterladen](https://github.com/SVWS-NRW/SVWS-Server/releases/latest) | `win64-installer-x.y.z.exe` |
| SchILD-NRW 3 | [Aktuelle Version herunterladen](https://github.com/SVWS-NRW/Schild-NRW-3/releases/latest) | `Setup_SchILD3_vx.y.z.exe` |

1. Öffnen Sie die jeweilige Downloadseite.
2. Scrollen Sie zum Abschnitt **Assets** und klappen Sie ihn gegebenenfalls auf.
3. Klicken Sie auf die oben genannte EXE-Datei. Die Zahlen im Dateinamen ändern sich mit jeder Version.
4. Prüfen Sie in den Versionshinweisen von SchILD-NRW 3, welche SVWS-Server-Version benötigt wird. Falls erforderlich, wählen Sie eine passende ältere Veröffentlichung.

Alternativ finden Sie die Programme auf der [offiziellen Downloadseite des Landes NRW](https://svws.nrw.de/svws-server-schild-nrw-3).

## 3. SVWS-Server installieren

Der SVWS-Server stellt die neue Schuldatenbank und den SVWS-Client für die Arbeit im Browser bereit. Alle dafür benötigten Komponenten werden gemeinsam installiert.

### 3.1 Installation starten

1. Öffnen Sie im Windows-Datei-Explorer den Ordner **Downloads**.
2. Starten Sie die Datei `win64-installer-…exe` per Doppelklick.
3. Bestätigen Sie die Windows-Abfrage zur Installation, sofern sie zum heruntergeladenen Installer gehört.
4. Akzeptieren Sie die Lizenzvereinbarung.
5. Übernehmen Sie die vorgeschlagenen Installationsordner und klicken Sie auf **Weiter**.

### 3.2 Datenbank einrichten

Aktivieren Sie die Option **Migriere aus einem Schild v2.x - Schema**. Lassen Sie die übrigen Installationsoptionen unverändert, sofern Ihre IT nichts anderes vorgibt.

| Eingabefeld | Was tragen Sie ein? |
| --- | --- |
| root-Kennwort | Übernehmen Sie das vorgeschlagene sichere Kennwort. Es wird für die Verwaltung aller Datenbanken benötigt. |
| Port | Lassen Sie `3306` unverändert. |
| Datenbank-Schema | Name Ihrer neuen Schuldatenbank, beispielsweise `svwsdb`. |
| Datenbank-Benutzer | Übernehmen Sie beispielsweise `svwsadmin`. |
| Datenbank-Kennwort | Übernehmen Sie das vorgeschlagene sichere Kennwort. Sie benötigen es später zur Einrichtung von SchILD-NRW 3. |

[Abbildung: Konfigurationsfenster des SVWS-Installers ansehen](https://schild3.svws-nrw.de/bilder/installation/installation-svws-server-konfiguration.png)

*Die Abbildung stammt aus der offiziellen Dokumentation und zeigt einen älteren Programmstand. Die dort sichtbaren Kennwörter sind keine Vorgaben für Ihre Installation.*

> **Wichtig:** Hinterlegen Sie beide Kennwörter sowie den Namen der Datenbank und des Datenbank-Benutzers sicher bei Ihrer IT, beispielsweise in einem zugelassenen Passwortmanager. Speichern Sie Kennwörter nicht in ungeschützten Textdateien oder Screenshots. Das root-Kennwort benötigen Sie nicht für die tägliche Arbeit.

Klicken Sie auf **Weiter**.

### 3.3 Zertifikat erstellen

Das Zertifikat ermöglicht die verschlüsselte Verbindung zum SVWS-Server.

- Zertifikats-Hostname: `localhost` für die hier beschriebene Einzelplatzinstallation.
- Schulname: Name Ihrer Schule.
- Ortsname: Ort Ihrer Schule.

Klicken Sie auf **Weiter**. Für eine spätere Netzwerknutzung muss die IT den passenden Hostnamen und das Zertifikat festlegen.

### 3.4 Bisherige Schuldaten übernehmen

1. Wählen Sie als Datenbankformat **Access MDB**.
2. Klicken Sie auf **Durchsuchen**.
3. Wählen Sie die von Ihrer IT bereitgestellte `.mdb`-Datei aus.
4. Klicken Sie auf **Weiter** und starten Sie die Installation.
5. Warten Sie, bis die Installation und die Datenübernahme abgeschlossen sind. Dies kann einige Zeit dauern.

![Auswahl der bisherigen Access-Datenbank im Installer](https://schild3.svws-nrw.de/bilder/installation/installation-svws-server-migration.png)

*Beispielabbildung aus der offiziellen Dokumentation; Dateiname und Programmversion können abweichen.*

Bei einer Fehlermeldung wenden Sie sich an Ihre IT, bevor Sie die Installation erneut starten.

## 4. Sicherheitszertifikat unter Windows installieren

Damit Windows der verschlüsselten Verbindung zu Ihrem eigenen SVWS-Server vertraut, muss das bei der Installation erzeugte Zertifikat einmalig eingerichtet werden.

1. Öffnen Sie im Datei-Explorer den Ordner **Dokumente**.
2. Öffnen Sie die Datei `SVWS.cer` per Doppelklick.
3. Klicken Sie auf **Zertifikat installieren**.
4. Wählen Sie **Lokaler Computer** und klicken Sie auf **Weiter**. Bestätigen Sie gegebenenfalls die Administratorabfrage.
5. Wählen Sie **Alle Zertifikate in folgendem Speicher speichern**.
6. Klicken Sie auf **Durchsuchen** und wählen Sie **Vertrauenswürdige Stammzertifizierungsstellen**.
7. Bestätigen Sie mit **OK**, **Weiter** und **Fertig stellen**.
8. Windows meldet den erfolgreichen Import.

![Schritte zum Import des SVWS-Zertifikats unter Windows](https://schild3.svws-nrw.de/bilder/installation/installation-svws-server-zertifikat-installieren-testkonfiguration.png)

*Quelle: offizielle SchILD-NRW-3-Dokumentation.*

> Installieren Sie ausschließlich das Zertifikat Ihrer eigenen, vertrauenswürdigen SVWS-Installation. Falls die Datei fehlt oder weiterhin eine Zertifikatswarnung erscheint, wenden Sie sich an Ihre IT. Ignorieren Sie keine Sicherheitswarnungen.

## 5. SVWS-Client zum ersten Mal öffnen

1. Öffnen Sie Ihren Browser, beispielsweise Microsoft Edge.
2. Geben Sie oben in die Adresszeile `https://localhost` ein.
3. Wählen Sie Ihre Schuldatenbank aus (beispielsweise `svwsdb`).
4. Melden Sie sich mit Ihren bisherigen persönlichen SchILD-NRW-Zugangsdaten an.
5. Prüfen Sie, ob Ihre Schuldaten und Schülerdaten vorhanden sind.

**Geschafft!** Wenn Sie Ihre Schuldaten sehen, können Sie den SVWS-Client bereits für die Oberstufenlaufbahnplanung nutzen. Speichern Sie die Adresse als Favoriten.

## 6. SchILD-NRW 3 installieren

### 6.1 Installation starten

1. Öffnen Sie erneut den Ordner **Downloads**.
2. Starten Sie `Setup_SchILD3_v…exe` per Doppelklick.
3. Bestätigen Sie die Windows-Abfrage zur Installation.
4. Übernehmen Sie den vorgeschlagenen Programmordner.
5. Übernehmen Sie das vorgeschlagene **SVWS-Arbeitsverzeichnis** (`C:\SVWS-Arbeitsverzeichnis`).
6. Übernehmen Sie die weiteren Standardeinstellungen und schließen Sie die Installation ab.

### 6.2 Verbindung zur Schuldatenbank einrichten

Nach der Installation öffnet sich das Konfigurationsprogramm automatisch. Prüfen oder ergänzen Sie die folgenden Angaben:

| Bereich | Feld | Eintrag für einen Einzelplatz |
| --- | --- | --- |
| Datenbank | Server | `localhost` |
| Datenbank | Port | `3306` |
| Datenbank | Datenbankschema | Ihr Name aus Schritt 3, z. B. `svwsdb` |
| Datenbank | Benutzername | Ihr Datenbank-Benutzer aus Schritt 3, z. B. `svwsadmin` |
| Datenbank | Kennwort | Ihr Datenbank-Kennwort aus Schritt 3 (nicht das root-Kennwort) |
| SVWS-Server | URL | `https://localhost` |
| SVWS-Server | Port | `443` |
| Proxy-Server | Alle Felder | Unverändert lassen, sofern Ihre IT nichts anderes vorgibt |
| Konfigurationsdatei | Verzeichnis | Vorgeschlagenen Ordner übernehmen |
| Konfigurationsdatei | Name | Wie das Datenbankschema, z. B. `svwsdb` |

![Beispiel für die Verbindungskonfiguration von SchILD-NRW 3](https://schild3.svws-nrw.de/bilder/installation/con-standalone.png)

*Beispielabbildung aus der offiziellen Dokumentation. Verwenden Sie Ihre eigenen Angaben und aktivieren Sie das Kontrollkästchen für den Verbindungstest.*

1. Aktivieren Sie **Beim Verbindungstest berücksichtigen**.
2. Klicken Sie auf **Verbindungstest**.
3. Beide Verbindungen (Datenbank und SVWS-Server) müssen erfolgreich getestet werden.
4. Klicken Sie auf **Datei speichern**, bestätigen Sie die Meldung und klicken Sie auf **Schließen**.

Falls Sie die Angaben später ändern müssen, kann Ihre IT das Programm `SchILD_DBConfig.exe` erneut mit Administratorrechten starten.

## 7. SchILD-NRW 3 starten und Installation überprüfen

Starten Sie SchILD-NRW 3 über das Desktop-Symbol oder das Windows-Startmenü. Melden Sie sich mit Ihren bisherigen persönlichen SchILD-Zugangsdaten an.

Prüfen Sie abschließend:

- [ ] Der SVWS-Client lässt sich im Browser ohne Sicherheitswarnung öffnen.
- [ ] Die Anmeldung im SVWS-Client funktioniert.
- [ ] Beide Verbindungstests in der SchILD-Konfiguration waren erfolgreich.
- [ ] SchILD-NRW 3 startet und die Anmeldung funktioniert.
- [ ] Die übernommenen Schuldaten, Schülerdaten und relevanten Oberstufendaten sind vorhanden.
- [ ] Die IT hat die technischen Zugangsdaten sicher hinterlegt und eine regelmäßige Datensicherung eingerichtet.

### Welches Programm nutze ich wofür?

```text
          Ihre gemeinsame Schuldatenbank
                     SVWS-Server
                          |
             +------------+------------+
             |                         |
        SVWS-Client               SchILD-NRW 3
        im Webbrowser             Windows-Programm
             |                         |
      Laufbahnplanung            Schulverwaltung
      und Kursblockung           und Abiturberechnung
```

Beide Programme arbeiten mit derselben neuen Schuldatenbank. Sie müssen die Daten nicht zwischen diesen beiden Programmen übertragen.

## 8. Mit der Oberstufenlaufbahnplanung beginnen

Öffnen Sie den SVWS-Client und wechseln Sie in den Bereich **Oberstufe**. Bereiten Sie dort die Laufbahnplanung Ihrer Schülerinnen und Schüler vor.

Das [Handbuch Oberstufenkoordination NRW](https://doku.svws-nrw.de/svws-client/handbuch_gost/) begleitet Sie bei der Einrichtung und Durchführung.

### Wie können Schülerinnen und Schüler ihre Laufbahn planen?

| Möglichkeit | Vorgehen |
| --- | --- |
| Persönliche Beratung | Die Lehrkraft öffnet die Laufbahn im SVWS-Client und plant gemeinsam mit der Schülerin oder dem Schüler. Keine weitere Installation nötig. |
| Beratung im Computerraum | Die IT stellt SVWS-WebLuPO im pädagogischen Netz bereit. Die Schülerinnen und Schüler bearbeiten ihre zuvor exportierten `.lp`-Dateien im Browser. |
| Planung von zu Hause | Die IT stellt SVWS-WebLuPO über eine geeignete Internetseite bereit. Die Schülerinnen und Schüler bearbeiten ihre `.lp`-Dateien auf dem eigenen Endgerät. |

Bei den beiden Varianten mit SVWS-WebLuPO erfolgt der Austausch in drei Schritten:

```text
SVWS-Client             SVWS-WebLuPO             SVWS-Client
Datei exportieren  -->  Laufbahn bearbeiten --> Datei importieren
     .lp                und exportieren              .lp
```

Die Lehrkraft prüft die importierten Laufbahnwahlen anschließend im SVWS-Client. Danach kann die weitere Planung einschließlich der Kursblockung erfolgen.

**Wichtig:** Die `.lp`-Dateien enthalten personenbezogene Daten. Verteilen und sammeln Sie diese ausschließlich über schulisch zugelassene Wege ein. SVWS-WebLuPO kann getrennt vom Verwaltungsnetz bereitgestellt werden; der SVWS-Server selbst darf nicht öffentlich im Internet erreichbar gemacht werden.

Weitere Informationen:

- [Laufbahnplanung mit WebLuPO](https://doku.svws-nrw.de/svws-client/handbuch_gost/4_laufbahnplanung/laufbahnplanung_mit_weblupo.html)
- [Installation von SVWS-WebLuPO – für die IT](https://doku.svws-nrw.de/svws-weblupo/weblupo_installation.html)

## 9. Was tun, wenn etwas nicht funktioniert?

| Problem | Was können Sie tun? |
| --- | --- |
| Der Installer startet nicht. | Prüfen Sie, ob Sie Administratorrechte besitzen und die richtige EXE-Datei heruntergeladen haben. |
| Der SVWS-Client ist nicht erreichbar. | Prüfen Sie die Adresse `https://localhost`. Lassen Sie gegebenenfalls durch Ihre IT prüfen, ob der SVWS-Server läuft. |
| Der Browser zeigt eine Sicherheitswarnung. | Prüfen Sie Schritt 4. Lassen Sie Zertifikat und Hostnamen durch Ihre IT kontrollieren. |
| Der Verbindungstest schlägt fehl. | Vergleichen Sie Datenbankschema, Benutzername, Kennwort, Serveradresse und Ports mit den Angaben aus Schritt 3. |
| Die Anmeldung funktioniert nicht. | Verwenden Sie Ihre persönlichen SchILD-Zugangsdaten, nicht das technische Datenbank-Kennwort. |
| Daten fehlen nach der Übernahme. | Arbeiten Sie nicht mit dem unvollständigen Datenbestand weiter. Wenden Sie sich an Ihre IT. |

## 10. Hilfe und weitere Informationen

- **Lokale IT:** Unterstützung bei Installation, Netzwerk, Zertifikaten, Datensicherung und Bereitstellung von SVWS-WebLuPO.
- **Fachberatung:** Über die [Fachberatersuche NRW](https://apps.schulministerium.nrw.de/BiPo/fbsuche/fbsuche.xhtml) finden Sie anhand Ihrer Schulnummer die zuständige Fachberatung.
- **Fortbildungen:** Im [Fortbildungsportal NRW](https://lfb.nrw.de/) wählen Sie Ihre Bezirksregierung und suchen im Bereich *Sonstige Aufgaben im System Schule – ADV in der Schulverwaltung* nach Angeboten zur Oberstufe und zum SVWS-Client.
- **Technische Dokumentation:** [SVWS-Server installieren](https://doku.svws-nrw.de/deployment/) und [SchILD-NRW 3 installieren](https://schild3.svws-nrw.de/administration/installation/installation-svws-server-und-schild-nrw-3.html).

Wenn mehrere Schulen SVWS-WebLuPO benötigen, kann eine gemeinsame Bereitstellung durch den IT-Dienstleister sinnvoll sein.

**Wir wünschen Ihnen viel Erfolg bei der Einrichtung und der Oberstufenlaufbahnplanung!**
