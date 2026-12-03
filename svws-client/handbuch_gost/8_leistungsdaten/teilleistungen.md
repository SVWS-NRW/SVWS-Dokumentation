# Teilleistungen

In der gymnasialen Oberstufe können Teilleistungen verwendet werden, um die einzelnen Bestandteile der Noten wie die *Sonstige Mitarbeit*, *Ergebnisse von schriftlichen Leistungen* oder *gleichwertigen komplexen Leistungsnachweisen* zu erfassen.

Beachten Sie an dieser Stelle, dass **Quartalsnoten** direkt in den Leistungsdaten der Fächer erfasst werden. Diese müssen nicht mehr als Teilleistungen angelegt werden.

Teilleistungen selbst werden zum aktuellen Zeitpunkt (SVWS-Client Version 1.5.2) mit SchILD-NRW 3 verwaltet, können dann aber über SVWS-WeNoM eingesammelt werden.

Gehen Sie in SchILD-NRW 3 in **Kataloge** und dort in **Teilleistungsarten**: hier werden grundsätzlich alle Teilleistungen generiert, die an Ihrer Schule verwendet werden können.

![Definieren von TL-Arten in ScHILD](./graphics/s3_teilleistungen_tl_arten.png "Definieren Sie Teilleistungsarten.")

## Teilleistungen Fächern zuweisen

Nachdem Teilleistungsarten grundsätzlich vorhanden sind, können Sie in Fächern eine Vorlage erzeugen, in der eine *Teilleistungsart* mit einer *Kursart* verknüpft wird. Im Anschluss kann über einen Gruppenprozess allen Schülern, die das *Fach* mit der *Kursart* haben, die betreffende Teilleistung in die Leistungsdaten eingetragen werden.

Gehen Sie in **Kataloge ➔ Fächer** und wählen ein Fach aus. Sie finden im Block **Details** rechts unten die Schaltfläche `Teilleistungsarten`.

![Erzeugen Sie in den Fächern Vorlagen für Teilleistungen](./graphics/s3_teilleistungen_katalog_fächer.png "Weisen Sie in den Fächern Kursarten zu, für die Sie eine Teilleistung erfassen möchten.")

Es werden nun für jedes Fach die Kursarten hinterlegt, in denen eine Teilleistung hinterlegt werden soll.

![Fügen Sie Teilleistungen einem Fach als Vorlage hinzu](./graphics/s3_teilleistungen_pro_fach_definieren.png "Weisen Sie einem Fach Teilleistungen nach Kursart zu.")

Nach einem Klick auf das `Plus +` öffnet sich ein Fenster, in dem zuerst die **Kursart** angewählt wird. Anschließend sehen Sie in der Liste unten alle **Teilleistungsarten**, die in der Schule definiert wurden.

Wählen Sie per **Haken ☑** die Teilleistungen an, die Sie diesem Fach mit dieser Kursart zuweisen möchten.

Hier im Beispiel eines *schriftltichen Grundkurses GKS* werden die vier Teilleistungen zu den *SoMi*-Noten, zwei *schriftlichen* Leistungen (Klausuren) und einem *gleichwertigen komplexen Leistungsnachweis* den Fächern hinzugefügt.

Klicken Sie auf `Übernehmen`, schließen Sie das Fenster und fahren Sie mit den anderen Kursarten dieses Faches fort.

Bei den anderen Kursarten in diesem Fach gilt:
* Der GKS gilt für die EF und Q-Phase, jedoch sind auch AB3, AB4 und AB5 normale schriftliche Fächer, die genauso wie der GKS aufgebaut sind, daher wäre die gleiche Teilleistungs-Zuweisung vorzunehmen.
* In einem *mündlichen Grundkurs (GKM)* werden die schriftlichen Teilleistungen und der gkL nicht benötigt, hier reichen die SoMi-Teilleistungen.
* In einem Leistungskurs *LK1* und *LK2* sind die mündlichen und schriftlichen Teilleistungen anzulegen, nicht aber der *gkL*.

Konfigurieren Sie anschließend alle anderen Fächer. Gehen Sie hierzu in ein Fach, in dem Sie schon Teilleistungen hinzugefügt haben, markieren Sie alle Teilleistungen und klicken Sie auf `Auswahl in Kopiervorlage`. In einem anderen Fach mit der gleichen Teilleistungsstruktur können Sie nun über `Aus Kopiervorlage einfügen` die gleiche Kursstruktur erzeugen.

## Eintragen von Teilleistungen in die Lernabschnitte

Damit Teilleistungen erfasst werden können, müssen diese den Schülerinnen und Schülern zugewiesen werden und zwar für jedes *Fach* in einem *Lernabschnitt*.

Wählen Sie zuerst die Schülermenge aus, denen Sie Teilleistungen in einem Lernabschnitt zuweisen wollen. 

Hier stehen Ihnen unterschiedliche Wege zur Verfügung, die alle über **Gruppenprozesse** erreicht werden, hierfür gibt es eine eigene Rubrik **Teilleistungen**.

![Die Teilleistungs-Gruppenprozesse](./graphics/s3_teilleistungen_gruppenprozesse.png "Verwalten Sie die Teilleistungen über Gruppenprozesse.")

### Teilleistungen aus Vorlage zuweisen

Der übliche Weg geht über den Gruppenprozess **Teilleistungsarten aus Vorlage zuweisen**.

Haben Sie die Fächer alle schon konfiguriert, können Sie einen Jahrgang, Ihre Oberstufe oder auch die ganze Schule auf einmal verarbeiten.

Ein Mausklick auf den Gruppenprozess startet diesen. Nun wird für jedes Fach geprüft, ob ein Schüler oder eine Schülerin
* dieses Fach im aktuellen Lernabschnitt belegt hat
* dieses Fach mit einer Kursart belegt hat, für die Teilleistungen vorgesehen sind
* diese Teilleistungsliste wird zugewiesen 

### Andere Gruppenprozesse

Mit den anderen Gruppenprozessen können Sie Teilleistungen einer Schülerauswahl direkt zuweisen, indem Sie ein Fach, eine Kursart und eine Liste der Teilleistungen anhaken. Weiterhin können Sie Teilleistungsarten per Haken auch global allen Fächern zuweisen.

Für Details zu diesen Gruppenprozessen schauen Sie in die Dokumentation von SchILD-NRW 3. Für dieses Handbuch werden Sie im Regelfall nicht benötigt.

Möchten Sie zugewiesene Teilleistungen korrigieren, dient der Gruppenprozess **Teilleistungen für einen Abschnitt löschen** dazu, alle Teilleistungen bei Schülerinnen und Schülern wieder zu entfernen und neue Teilleistungen im Anschluss zu setzen.

## Notengebung

Sie können Noten über die zwei Gruppenprozesse zur *Noteneingabe* zum Beispiel kursweise nachtragen. Wählen Sie hierzu das *Fach* und die *Teilleistungsart* aus, klicken Sie dann auf `Aktualisieren` und es werden alle Schülerinnen und Schüler angezeigt.

![Noten per Gruppenprozess eintragen](./graphics/s3_teilleistungen_gruppenprozess_noten.png "Tragen Sie Noten einer Teilleistungsart gruppenweise ein.")

Tragen Sie Änderungen ein, steht die Schaltfläche `In Datenbank übernehmen` zur Verfügung. Zuvor können Sie mit `Datum übernehmen` das links von der Schaltfläche eingestellte Datum bei allen Personen eintragen.

In der Regel werden Teilleistungen aber über den SVWS-WebNotenManager durch die Lehrkräfte eingetragen.

Sie können auch in SchILD-NRW 3 in die Leistungsdaten gehen, das Fach aufklappen und dort pro Person und pro Fach Teilleistungen eintragen und einsehen.

![Leistungsdaten und Teilleistungen in SchILD](./graphics/s3_teilleistungen_leistungsdaten.png "Die Teilleistungen in den Leistungsdaten.")