# Einstellungen

Über **Einestellungen** können Sie für den SVWS-Server global geltende Einstellungen vornehmen.

Darunter finden Sie unter **Client-Info** ein Link auf das **Impressum**.

## Einstellungen aufrufen

Je nach Skalierung Ihres Browserfensters finden Sie das **⚙ Zahnrad-Symbol** für die Einstellungen unten links oder oben rechts.

Die Seitenleiste mit den Apps ist links:

![Einstellungssymbol unten links](./graphics/svws_einstellungen_links.png "Ist die Seitenleiste mit den Apps links, finden Sie die Einstellungen unten links.")

Die Seitenleiste mit den Apps ist oben:

![Einstellungssymbol oben rechts](./graphics/svws_einstellungen_oben.png "Ist die Seitenleiste mit den Apps oben in der Kopfzeile, finden Sie die Einstellungen oben rechts.")

Weiterhin finden Sie an diesen Stellen die Schaltflächen zum `Abmelden` und die **Client-Info** mit der Versionsnummer und dem Lesbarkeitshinweis bezüglich der Geschlechterverwendung.

Über die **App Einstellungen* erreichen Sie die **Benutzerverwaltung** und **Allgemeine Einstellungen**.

![Einstellungsdialog](./graphics/svws_einstellungen_einstellungen_email.png "Der Einstellungsdialog.")

## Allgemein

### E-Mail-Server-Einstellungen

Wählen Sie den SMTP-Server, den der SVWS-Server grundsätzlich für das Versenden von Emails nutzen soll.

Kontakten Sie Ihren E-Mailanbieter oder Ihre IT für die Daten des Servers und setzen Sie den SMPT-Namen, ob Sie StartTLS oder direkt TLS verwenden und den Port wie vorgegeben.

Die Anmeldedaten des E-Mailbenutzers werden je Nutzer in der Einstellungen für den *angemeldeten Benutzer* hinterlegt.

Für einen E-Mail-Versand setzt der SVWS-Server zwingend einen SMTP-Server voraus, der folgende Bedingungen erfüllt:

* *Anmeldung*: Jede Verbindung verlangt eine Anmeldung mit Benutzername und Kennwort (SMTP-AUTH). Das gilt auch für Verbindungen vom SVWS-Server. Eine Freigabe allein über die IP-Adresse des SVWS-Servers genügt nicht.
* *Absenderprüfung*: Der SMTP-Server nimmt nur Absenderadressen an, die zum angemeldeten Zugang gehören. Andere Absender lehnt er ab. Sie setzen die Absenderadresse unter *angemeldeter Benutzer* oben links im SVWS-Client.
* *TLS* und *StartTLS*: Die Verbindung zum SMTP-Server wird verschlüsselt, wenn **Nutze TLS** oder **Nutze StartTLS** eingeschaltet ist. Üblich ist TLS auf Port 465 und StartTLS auf Port 587. Bietet der SMTP-Server bei StartTLS keine Verschlüsselung an, bricht der SVWS-Server den Versand ab. Unterstützt werden TLS 1.2 und TLS 1.3.
* *Ohne Verschlüsselung*: Sind beide Einstellungen aus, überträgt der SVWS-Server E-Mails und Zugangsdaten unverschlüsselt. Das ist nur für einen internen SMTP-Server in einem abgeschotteten Netz gedacht.
* *Trust TLS Host*: Diese Einstellung nutzen ausschließlich externe Programme. Der SVWS-Server wertet sie nicht aus.

## Benutzerverwaltung

* Bei den **Benutzergruppen** werden Rechte eingestellt, die Nutzer eines bestimmten Typs haben.
* Unter **Benutzer** werden dann konkreten Nutzern eine oder mehrere dieser Benutzergruppen zugewiesen und somit werden den Nutzern konkrete Rechte zugewiesen.

Die Benutzerverwaltung wird in jeweils eigenen Artikeln erläutert.

## Hinweis: "Aktuell angemeldeter Benutzer"

Beachten Sie an dieser Stelle auch die Möglichkeit, **Einstellungen für ihren aktuell angemeldeten Benutzer** vorzunehmen. Diese Einstellungen finden Sie immer oben links:

![Einstellungen zum aktuellen Nutzer aufrufen (oben links)](./graphics/svws_einstellungen_aktuellerNutzer.png "Rufen Sie die Einstellungen für den aktuellen Nutzer auf.")

Die Details zu diesen Einstellungen finden Sie im Bereich der **App Aktueller Benutzer**.
