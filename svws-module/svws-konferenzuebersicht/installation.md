# Bereitstellung der SVWS-Konferenzübersicht

Laden Sie den SVWS Konferenzübersicht auf der [Seite des MSB für Schulverwaltungssoftware](https://www.svws.nrw.de/) im Bereich für [Tools und Module](https://www.svws.nrw.de/svws-server-schild-nrw-3/svws-server-tools-module) herunter.

## Starten der ausführbaren .exe-Datei (Standard unter MS Windows)

Sie können die ausführbare .exe-Datei in MS Windows direkt starten, sofern Sie auf Ihrem Computer mit Ihrem Betriebssystem-Benutzer die Rechte hierfür haben.

Hierbei wird ein Desktop-Icon installiert. 

>[!NOTE] Dateiendungen werden von MS Windows per Standard ausgeblendet.
>Beachten Sie, dass unter MS Windows die Dateiendungen häufig per Standard im Explorer nicht zu sehen sind.
>Ihre Dateien heißen dort also nur "SVWS-Konferenzübersicht.Setup.VERSION" oder, im Falle der nicht-installierten Version, "index".

Teilweise werden Ihnen die Rechte durch die IT nicht eingeräumt, eigene ausführbare Dateien zu starten. Kontaktieren Sie in diesem Fall Ihre IT und bitten Sie darum, SVWS-Konferenzübersicht für Sie zu installieren.

Starten Sie die Konferenzübersicht mit einem Doppelklick auf das Icon.

Nutzen Sie die SVWS-Konferenzübersicht auf diese Weise, können Sie mit dem Login fortfahren. 

---

## Installation der App auf einem Rechner oder im Netzwerk

![Unterschiedliche Arten, das Modul zu starten](./graphics/konferenz_dateien_zum_starten.png "Es gibt mehrere Möglichkeiten, das SVWS-Konferenzmodul zu starten.")

Das SVWS-Konferenzmodul steht als *ausführbare .exe* für MS Windows, als *appimage* für Linux oder als *Browser-startbare Datei* bereit.

* Wenn Sie die .exe in MS Windows starten, wird eine vom sonstigen Betriebssystem und den dort installierten Programmen vollständig selbstständige Umbegung mit allen nötigen Komponeten bereitgestellt.
Hierbei wird ein Desktop-Icon installiert, über welches das SVWS-Konferenzmodul direkt gestartet werden kann. 

* Die .zip-Datei muss entpackt werden, dann lässt sich die `index.html` starten und das SVWS-Konferenzmodul läuft in ihrem Browser. Diese Version kann damit auf jedem Betriebssystem startet, das einen aktuellen Browser unterstützt.

* Die .appimage-Datei kann unter Linux mit `chmod +x` ausführbar gemacht und dann per `./appimage` gestartet werden.

### Starten der browserbasierten index.html

Die Konferenzübersicht läuft in einem Browser und setzt daher kein bestimmtes Betriebssystem voraus!

![Die heruntergeladene zip](./graphics/konferenz_zip.png "Die heruntergeladene .zip-Datei ist noch zu entpacken.")

Laden Sie die SVWS-Konferenzübersicht herunter. Die Datei ist eine gepackte .zip und muss entpackt werden.

![Alles Extrahieren](./graphics/konferenz_zip_entpacken.png "Klicken Sie mit der rechten Maustaste auf die Datei und extrahieren Sie alles.")

Mit einem `rechten Mausklick` öffnet sich in MS Windows das Kontextmenü, wählen Sie hier `Alle extrahieren...` und wählen Sie dann einen geeigneten Speicherort.

![Nach dem Entpacken](./graphics/konferenz_zip_entpacken_fertig.png "Nach dem Entpacken können Sie die index.html starten.")

Nach dem Entpacken liegen nun die `index.html` und der Unterordner `/assets/` in Ihrem Konferenzverzeichnis. Dieses Verzeichnis können Sie frei irgendwohin kopieren.

In einer Netzwerkumgebung stellen Sie die App über eine Ordner-/Dateifreigabe zur Verfügung, legen Sie das Konferenzmodul zum Beispiel in das *SVWS-Arbeitsverzeichnis*.

::: tip Hinweise
Blendet Ihr Betriebssystem Dateiendungen aus, sehen Sie die Datei nur als `index`.

Das Icon der Datei variiert je nach installiertem Internetbrowser.
:::

::: tip Betrieb über einen Webserver
Hinweis für die IT: Ein einfacher statischer Webserver reicht aus, um die App im Schulnetz bereitzustellen.
:::

Voraussetzungen:

- Ein aktueller Browser: Firefox, Chrome (Chromium-basiert), Edge oder Safari.
- JavaScript muss aktiviert sein.
- Desktop-Browser werden empfohlen; die Oberfläche ist für große Bildschirme optimiert.

### Erzeugen eines Impressums

Die Datei `impressum.example.js` kann verwendet werden, um ein eigenes Impressum zu setzen, falls man einen öffentlich erreichbaren Webserver betreibt und damit eines anzeigen muss.

![Das Impressum wurde noch nicht gesetzt](./graphics/konferenz_impressum_ungesetzt.png "Das Impressum wurde noch nicht gesetzt.")

Bennen Sie zuerst die Datei in `impressum.js` um und editieren Sie diese dann mit den gewünschten Daten mit einem Texteditor. Speichern Sie diese Datei.

![Die umbenannte Datei impressum.js](./graphics/konferenz_impressum_js.png "Die umbenannte Datei impressum.js.")

Anschließend wird das Impressum wie eingestellt angezeigt.

![Das gesetzte Impressum](./graphics/konferenz_impressum_gesetzt.png "Ein definiertes Impressum (auszugsweise).")

## Lokale Nutzung (offline)

Alle Daten bleiben im Browser und werden nicht im Netzwerk oder an Dritte übertragen.

- Die Anwendung kann per Doppelklick auf `index.html` geöffnet werden.
- Offline-Modus ist besonders geeignet, wenn kein direkter Zugriff auf den SVWS-Server möglich ist.
- Alle Verarbeitung findet lokal im Browser statt. Achten Sie darauf, dass nur berechtigte Personen Zugriff auf die Arbeitsrechner haben.

### Dateien, Zugriffsschutz und Problembehandlung

- Die App verarbeitet den ENM-Export des SVWS als gzip-komprimierte JSON-Datei (`enm.json.gz`).
- Stellen Sie sicher, dass die Datei vollständig heruntergeladen und nicht umbenannt wurde; beachten Sie hierbei, dass MS Windows per Standard Dateiendungen im Windows-Explorer ausblendet und diese daher nicht sichtbar und kontrollierbar sind.
- Sensible Dateien, also die `enm.json.gz` mit Ihren personalisierten Leistungsdaten, sind sicher zu übertragen und zu sepichern. Nutzen Sie zum Beispiel per verschlüsseltem Dateitransfer oder die Ablage auf einem gesicherten Netzlaufwerk.

- Große ENM-Exporte im Bereich von "Dutzenden MB" benötigen mehr Arbeitsspeicher und CPU beim Entpacken und Einlesen. Bei Problemen empfehlen sich:
  - kleinere Dateien mit Schüler-Teilmengen verwenden, etwa nur die Schüler des Jahrgangs der aktuellen Konferenz
  - die Datei auf einen Schulserver legen und dort filtern (IT-Unterstützung)

## Online-Abruf (optional)

- Für den Online-Abruf werden die **SVWS-Server-URL**, das Schema (also den **Namen Ihrer "Datenbank"**) sowie **Ein normaler Datenbank-Benutzername** und **Passwort** benötigt (Basic Auth). Hierbei ist zu beachten, dass der Datenbank-Benutzer die üblichen Rechte hat, also gegebenenfalls nicht alle Klassen sehen/ändern kann.
- Bei Verbindungsproblemen prüfen Sie bitte:
  - den Netzwerkzugang zum SVWS-Server
  - Gültigkeit des Service-Zertifikats - selbstsignierte Zertifikate müssen vom System/Browser *vertraut* werden, klicken Sie hierzu *Zertifikat vertrauen* an.
  - Die für sichere Kommunikation im Netzwerk verantwortliche CORS-Konfiguration, falls die App aus dem Browser eines Client-Rechners auf einen Server zugreift.
