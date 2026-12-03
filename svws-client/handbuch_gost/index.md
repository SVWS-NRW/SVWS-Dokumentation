# Das Große Handbuch Oberstufenkoordination NRW

Dieses Handbuch richtet sich an Personen, die Aufgaben der **Oberstufenkoordination (Gy)** oder **Abteilungsleitungen der gymnasialen Oberstufe (Ge)** in NRW in Gänze oder Teilen wahrnehmen.

Weiterhin gibt es unter vielen Bezeichnungen einen Jahrgang betreuende "Jahrgangskoordinatoren", "Beratungslehrer", über Entlastungsstunden und/oder Beförderungsstellen unterstützende Lehrkräfte, die Teile dieses Handbuchs hilfreich finden könnten.

:::tip Handbuch 1.0
Ob sich jemand erstmals einarbeitet, sich im neuen SVWS-Client orientiert oder etwas noch einmal nachschlagen möchte: Hier ist das Handbuch!

Dieses Handbuch wurde mit dem Stand des Releases Juli/Oktober 2026 vom SVWS-Client (1.5.1) und SchILD-NRW 3 erstellt.

Screenshots wurden mit einem Jahrgang der bisherigen APO-GOSt erzeugt. Wo dies relevant wurde, sind die Screenshots und Ausführungen auf die APO-GOSt (2027) erweitert worden.
:::

Möchten Sie einzelne Kapitel ausdrucken, nutzen Sie `Strg + P`, um den Druckdialog Ihres Browsers aufzurufen.

## Verwendete Programme

Die Daten werden mit dem **SVWS-Client** und **SchILD-NRW 3** verwaltet. Nutzen Sie SchILDzentral, sind die Prozesse analog.

````mermaid
flowchart BT
    id1[(SVWS-Server)] <--> s1(SVWS-Client)
    id1 <--> s2(SchILD-NRW 3<br>SchILDzentral)
````

Beide Programme greifen auf den gleichen Datenbestand zurück, der im Hintergrund vom SVWS-Server bereitgestellt wird. Sofern möglich wird der moderne SVWS-Client für die Arbeit verwendet. Dazu ist SchILD 3 ein mächtiges Werkzeug, das Funktionen bereitstellt, die im SVWS-Client nicht oder noch nicht vorhanden sind. 

Für die Laufbahnplanung und Beratung kann das Tool zur "Laufbahnplanung in der Oberstufe" **SVWS-WebLuPO** genutzt werden. Zum Einsammeln von Leistungsdaten kann der **SVWS-WebNotenManager** verwendet werden.

Dieses Handbuch erläutertert die technischen Vorgänge, die im Laufe eines Schuljahres durchlaufen werden. Konsultieren für den Rechtsrahmen bitte die geltenden Vorschriften.

:::tip Verwendung des Handbuches im Browser
Um das Handbuch zu verwenden, orientieren Sie sich links am Inhaltsverzeichnis und nutzen Sie den `Zurück-Button` Ihres Browsers.
:::

## Weitere Unterstützung

Weitere Unterstützung gibt es im
+ **Forum für Schulverwaltungssoftware zum Mitlesen und Fragenstellen**,
+ in der [**Dokumentation zu SchILD-NRW 3**](https://schild3.svws-nrw.de/) und natürlich 
+ **in dieser Dokumentation**.
+ Nehmen Sie die exzellenten **ADV-Fortbildungsangebote Ihrer Bezirksregierung** zur Kenntnis (ADV steht für Allgemeine Datenverarbeitung).
+ Weiterhin können Sie immer die **Fachberatung Ihrer Schule** kontaktieren.

Alle diese Möglichkeiten können Sie über die [Webseite des MSB zu Schulverwaltungssoftware](https://svws.nrw.de) erreichen.

:::tip Fragen Sie die Fachberatung und im Forum!
Aus der Praxis hat sich der Rat ergeben: Bei Problemen ist es oft zeiteffektiv, die Hilfemöglichkeiten schnell in Anspruch zu nehmen, anstatt alleine viel Zeit drauf zu verwenden. Die Fachberatung hilft gerne!
:::

Dieses Handbuch ist nicht als rechtliche Beratung, zum Beispiel aber nicht beschränkt auf die APO-GOSt, zu verstehen.

## Das Schuljahr in der Übersicht

````mermaid
flowchart LR
    Anfang(Schüler anpassen<br>Wahlen und Umwahlen) ==> B(Blocken und<br>Kurse zuweisen) ==> C(Leistungsdaten einsammeln<br>Prüfen: Versetzung, FHR, Abitur)==> ZD(Zeugnisdruck)
    ZD ==> E(Versetzung EF ➜ Q1<br>Weiter in Q-Phase)
    ZD ==> NV(EF: Nichtversetzung<br>Q: Zu viele Defizite)
    NV ==Bei Wiederholung==> NSJ[Neues Schuljahr]
    E ==> NSJ
    NV ==> Abgang>Abgang vor dem Abitur]
    ZD ==Q2.2==> ABI_Z(Abiturzulassung)
    ABI_Z ==> ABI>Abiturprüfung]
````

## Rollenklarheit

In der Schulverwaltung gibt es unterschiedliche Rollen. Als Oberstufenkoordination sind Sie grundsätzlich für die Organisation der Oberstufenjahrgänge verantwortlich.

Dieser Aufgabenbereich wird von **Administrativen Aufgaben der IT** berührt, etwa, wenn es um die Installation, Einrichtung oder das Update der verwendeten Programme geht. In den Bereich der IT fallen auch die Wartung der Computer, mit denen Sie arbeiten.

Dann gibt es Aufgaben der **Schulischen Administration**. Dieser Bereich ist schon weicher definiert, typischerweise sind das "SchILD-Teams" oder "Schulverwaltungskoordinatoren". Dieser Bereich umfasst häufig das Konfigurieren und Einsammeln von Notendateien, den Zeugnisdruck oder, in der Sekundarstufe I, das Einrichten von Kursen - alles in Eigenverantwortung oder unterstützend der Jahrgangs-Koordinatoren oder -Abteilungsleitungen.

Darüber hinaus wird die Oberstufenkoordination auch von **Jahrgangskoordinatoren** (oder Jahrgangsberatungslehrkräften oder...) unterstützt.

Wichtig ist an dieser Stelle, dass Ihnen klar ist, welche Rolle(n) Sie haben und wann und wo Sie andere Personen beauftragen, die Grundlagen für Ihre Arbeit zu schaffen. Zum Beispiel: Sind Sie persönlich verantwortlich, den SVWS-WebNotenManager aufzusetzen, das Oberstufen-Noteneinsammeln vorzubereiten und dann die Noten einzusammeln? Oder fallen diese Aufgaben bei Ihnen in den Bereich der IT beziehungsweise an mit Schulverwaltungsorganisation beauftragte Personen?

Stellen Sie für sich und andere Rollen- und Aufgabenklarheit her, mit dem Ziel, effektiv und ohne vermeidbare Hektik durch das Schuljahr zu kommen.

## Der Rechtsrahmen

Bei dieser Anleitung handelt es sich um eine technische Hilfe und orientiert exemplarisch. An vielen Stellen kommt es auf die Details der relevanten Rechtstexte wie das SchulG, die geltende APO-GOSt, Verwaltungsverfügungen und Kommentare zu den Rechtstexten, Absprachen mit der zuständigen Schulaufsicht oder Inhalte von Implementationsveranstaltungen (etc.) an. Dieser Rahmen ist von diesem Handbuch nicht rechtsverbindlich und erschöpfend abzudecken.