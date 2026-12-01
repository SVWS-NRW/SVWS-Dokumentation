# Das Große Handbuch Oberstufenkoordination

Dieses Handbuch richtet sich an Personen, die Aufgaben der **Oberstufenkoordination (Gy)** oder **Abteilungsleitungen der gymnasialen Oberstufe (Ge)** in NRW ganz oder in Teilen wahrnehmen.

Auch Lehrkräfte, die einen Jahrgang betreuen – unter Bezeichnungen wie "Jahrgangskoordination" oder "Beratungslehrkraft", über Entlastungsstunden oder Beförderungsstellen –, finden in Teilen dieses Handbuchs Unterstützung.

:::tip Handbuch 1.0
Ob sich jemand erstmals einarbeitet, sich im neuen SVWS-Client orientiert oder etwas noch einmal nachschlagen möchte: Hier ist das Handbuch!

Dieses Handbuch wurde mit dem Stand des Releases Juli/Oktober 2026 vom SVWS-Client (1.5.1) und SchILD-NRW 3 erstellt.

Alle Screenshots werden mit einem Jahrgang der bisherigen APO GOSt erzeugt. Sobald diese Jahrgänge auslaufen, werden die Screenshots und Ausführungen auf die APO GOSt (2027) umgestellt. Die APO GOSt (2027) gilt erstmals für Schülerinnen und Schüler, die zum Schuljahr 2027/28 in die Einführungsphase eintreten und 2030 ihr Abitur ablegen.
:::

## Verwendete Programme

Die Daten werden mit dem **SVWS-Client** und **SchILD-NRW 3** verwaltet. Nutzen Sie SchILDzentral, sind die Prozesse analog.

````mermaid
flowchart BT
    id1[(SVWS-Server)] <--> s1(SVWS-Client)
    id1 <--> s2(SchILD-NRW 3<br>SchILDzentral)
````

Beide Programme greifen auf denselben Datenbestand zu, der im Hintergrund vom SVWS-Server bereitgestellt wird. Was Sie in einem Programm eintragen, sehen Sie sofort auch im anderen. Sofern möglich, wird für die Arbeit der moderne SVWS-Client verwendet. SchILD-NRW 3 ergänzt ihn als mächtiges Werkzeug um Funktionen, die im SVWS-Client (noch) nicht vorhanden sind.

Für die Laufbahnplanung und Beratung kann das Werkzeug zur "Laufbahnplanung in der Oberstufe" **SVWS-WebLuPO** genutzt werden. Zum Einsammeln von Leistungsdaten kann der **SVWS-WebNotenManager** verwendet werden.

## Weitere Unterstützung

Weitere Unterstützung gibt es
+ im **Forum für Schulverwaltungssoftware** zum Mitlesen und Fragenstellen,
+ in der [**Dokumentation zu SchILD-NRW 3**](https://schild3.svws-nrw.de/),
+ in der **Dokumentation zum SVWS-Client**, zu der dieses Handbuch gehört,
+ in den **ADV-Fortbildungsangeboten Ihrer Bezirksregierung** (ADV steht für Allgemeine Datenverarbeitung) und
+ bei der **Fachberatung Ihrer Schule**.

Alle diese Möglichkeiten erreichen Sie über die [Webseite des MSB zu Schulverwaltungssoftware](https://svws.nrw.de).

:::tip Fragen Sie die Fachberatung und im Forum!
Aus der Praxis hat sich der Rat ergeben: Bei Problemen ist es oft zeiteffektiv, die Hilfemöglichkeiten schnell in Anspruch zu nehmen, anstatt alleine viel Zeit darauf zu verwenden. Die Fachberatung hilft gerne!
:::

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

Dieser Aufgabenbereich wird von **administrativen Aufgaben der IT** berührt, etwa wenn es um die Installation, Einrichtung oder das Update der verwendeten Programme geht. In den Bereich der IT fällt auch die Wartung der Computer, mit denen Sie arbeiten.

Dann gibt es Aufgaben der **schulischen Administration**. Dieser Bereich ist weicher definiert, typischerweise sind das "SchILD-Teams" oder "Schulverwaltungskoordinatoren". Er umfasst häufig das Konfigurieren und Einsammeln von Notendateien, den Zeugnisdruck oder, in der Sekundarstufe I, das Einrichten von Kursen – in Eigenverantwortung oder zur Unterstützung der Jahrgangskoordinationen und Abteilungsleitungen.

Darüber hinaus wird die Oberstufenkoordination von **Jahrgangskoordinatoren** (oder Jahrgangsberatungslehrkräften) unterstützt.

Wichtig ist, dass Ihnen klar ist, welche Rolle(n) Sie haben und wann Sie andere Personen beauftragen, die Grundlagen für Ihre Arbeit zu schaffen. Zum Beispiel: Sind Sie persönlich dafür verantwortlich, den SVWS-WebNotenManager aufzusetzen, das Noteneinsammeln für die Oberstufe vorzubereiten und dann die Noten einzusammeln? Oder fallen diese Aufgaben in den Bereich der IT beziehungsweise an Personen, die mit der Schulverwaltung beauftragt sind?

Stellen Sie für sich und andere Rollen- und Aufgabenklarheit her, mit dem Ziel, effektiv und ohne vermeidbare Hektik durch das Schuljahr zu kommen.

## Der Rechtsrahmen

Dieses Handbuch ist eine technische Anleitung und orientiert sich an Beispielen. Es ist keine Rechtsberatung. An vielen Stellen – bei Belegpflichten, Zulassungen, Rücktritten, Wiederholungen, Zeugnisformularen und Beschlussfähigkeiten – kommt es auf die Details der geltenden Rechtstexte an: das SchulG, die für den Jahrgang gültige APO GOSt mit ihren Verwaltungsvorschriften, Kommentare, Absprachen mit der zuständigen Schulaufsicht und Inhalte von Implementationsveranstaltungen. Diese Texte kann und will das Handbuch weder rechtsverbindlich noch erschöpfend abdecken. Konsultieren Sie sie an den genannten Stellen und klären Sie Unklarheiten mit der zuständigen Stelle.

:::tip Automatische Prüfungen sind eine Hilfestellung
Alle Berechnungen in SchILD-NRW 3 und im SVWS-Client – für Laufbahnen, Versetzungen, Abschlüsse, die Fachhochschulreife und die Abiturzulassung – sind Hilfestellungen. Die Verantwortung für die Korrektheit der Beratung und der Ergebnisse liegt immer bei den zuständigen Personen.
:::
