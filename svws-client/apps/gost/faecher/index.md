# Fächer

Unter **Fächer** wird als Vorlage oder individuell für jeden Jahrgang festgelegt, in welchem Abschnitt ein Fach angeboten wird und ob es als Abiturfach im GK oder LK belegbar ist.

## Die "Allgemeine Vorlage"

In der *"Allgemeinen Vorlage"* werden grundsätzlich alle Fächer in ihren Gemeinsamkeiten konfiguriert, so dass in der jeweiligen Vorlage für einen *"Abiturjahrgang (20xx)"* nur die für diesen Jahrgang geltenden Abweichungen eingestellt werden müssen. 

![Beispiel für zulässige Fachwahlen](./graphics/SVWS_Oberstufe_Faecher_1.png "Alle hier gezeigten Fächer sind durch die Oberstufe belegbar, KR und ER jedoch nur als GK.")

Im Beispiel oben sind die Fächer *ER* und *KR* im *Abiturjahrgang 2025*, der im aktuellen Schuljahr der Datenbank die *Q1* ist, durchgehend durch Schülerinnen belegbar. Diese Fächer stehen stehen aber nicht als LK zur Wahl.

![Beispiel für Projektkurse/Vertiefungskurse](./graphics/SVWS_Oberstufe_Faecher_1_Beispiel2.png "Im Beispiel sind Vertiefungs- und Projektkurse konfiguriert.")

Im zweiten Beispiel oben sind die *Vertiefungskurse* und *Projektkurse* zu sehen. Die Vertiefungskurse werden nur in der EF und der Q1 angeboten, wobei der *Vertiefungskurs Deutsch* nur in der EF belegt werden kann.

Die *Projektkurse* sind im Beispiel in der Q1 belegt. Nach der APO GOSt 2027 liegen sie in den beiden Halbjahren der Q2. 

Hier im Beispiel wurde die Wahloption, sie von 2-stündig auf 3-stündig umzustellen von der Schule gewählt. Die Referenzfächer werden für alle Abiturjahrgänge einmalig in der *Allgemeinen Vorlage* konfiguriert.

Zu den **Projektkursen** ist zu beachten, dass ein Referenzfach oder alternativ zwei Referenzfächer für alle Projektkurse in der *Allgemeinen Vorlage* global eingestellt werden.

Von den zugeordneten *Referenzfächern* ist mindestens eines zu belegen, damit der Projektkurs angewählt werden kann.

Anschließend können Sie für jeden *Abiturjahrgang* einstellen, welche der in der Allgemeinen Vorlage definierten Kurse tatsächlich zur Wahl stehen.

:::tip Wann werden Einstellungen aus der Allgemeinen Vorlage übernommen?
Ein *Abiturjahrgang* basiert bei seiner Erstellerung auf der *Allgemeinen Vorlage*. Wird diese im Anschluss noch einmal verändert, werden die Änderungen *nicht* in schon existierende Abiturjahrgänge übernommen.

Die Ausnahme stellen Projektkurse dar, ihre Referenzfächer werden immer in der Allgemeinen Vorlage für alle Abiturjahrgänge gesetzt.
:::

## Unzulässige Kombinationen

Sind an Ihrer Schule manche Kombiniationen unzulässig, lassen sich diese unter **unzulässige Kombinationen** hinterlegen.

Es genügt, eine unzulässige Kombinationen einmal einzutragen, schließt Fach A das Fach B aus, gilt dies auch automatisch andersherum.

:::tip Beachten Sie Importe
Durch Importe wird eventuell eine Kombination doppelt eingetragen.
:::

**Beispiel:**

```txt
KR schließt ER aus
und
ER schließt KR aus.
```

In einem solchen Fall kann eine der Eintragungen gelöscht werden.

![Oberstufe_Faecher_unzKomb_1](./graphics/SVWS_Oberstufe_Faecher_unzKomb_1.png "Hier im Beispiel schließen sich KR und ER gegenseitig aus. Ebenso werden KR und ER jeweils mit PL ausgeschlossen.")

## Geforderte Kombinationen

Bedingt die Wahl eines bestimmten Faches die Wahl eines anderen Faches, kann die Bedingung in der logischen Reihenfolge unter **geforderte Kombinationen** eingetragen werden.

Die Gründe für geforderte Kombinationen können eine möglichen Profilbildung, aber auch organisatorisch bedingt sein.

Zum Beispiel könnte bei einem sprachlichen Profil ein Deutsch-LK zwangsläufig an den Englisch-LK gekoppelt sein oder bei einem biochemischen Profil könnte das Belegen eines Bio-LKs auch das belegen eines Chemie-GKs erfordern.

Hier ist zu beachten, dass ein *Fach* jeweils mit einer *Kursart* anzugeben ist. Daher könnten und müssen GKs, LK, ZKs, PKs oder ähnlich getrennt verwaltet werden.

Wird die *Kursart* frei gelassen, ist die Kursart beliebig.

![Oberstufe_Faecher_gefBed_1](./graphics/SVWS_Oberstufe_Faecher_gefBed_1.png "Hier erfordert das Belegen eines Zusatzkurses in GE oder SW das belegen des jeweils anderen Faches in einer beliebigen Kursart.")

## Hinweis zur Festlegung von Kombinationen

Legen Sie nur so wenige Kombinationen fest, die gefordert beziehungsweise unzulässig sind, wie nötig.

Alle von der APO GOSt festgelegten Rahmenbedingungen sind nicht hier einzustellen, sondern sollten im System hinterlegt sein.

## Beispiele

Es wird im Bild unten eine Laufbahnwahl dargestellt, in der Fehler enthalten sind.

* *ER schließt KR aus*: Daher erhalten im Beratungsbogen beide Fächer einen Warnhinweis.

* *GE-ZK fordert SW-GK*: Daher erhält *SW* bei Wahl von *GE-ZK* einen Warnhinweis.

:::tip Keine "oder"-Bedingungen
Derzeit besteht keine Möglichkeit **oder**-Forderungen zu erstellen, beispielsweise *GE-ZK fordert SW-LK* **oder** *SW-GK*.
:::

![Oberstufe_Faecher_Bedingungen_Beispiel_1](./graphics/SVWS_Oberstufe_Faecher_Bedingungen_Beispiel_1.png "Durch rote Ausrufezeichen wird auf Fehler aufmerksam gemacht, die gegen die Kombinationseinstellungen verstoßen.")

Die **Ausrufezeichen ⓘ** machen hierbei auf Fehler aufmerksam.

In diesem Beispiel wurde ein Geschichte-Zusatzkurs *ZK* belegt, ohne dass auch ein geforderter SoWi-Kurs angewählt wurde. Weiterhin wurden *KR*, *ER* und *PL* zusammen angewählt, die aber jeweils gegenseitig ausgeschlossen sind.
