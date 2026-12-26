# Steckbrief für die Projekthomepage www.vamireo.de

Stand: 26.12.2026 · Grundlage: die öffentlichen Repositorys der VAMIREO-Familie auf GitHub
(README, Changelog, Handbücher): VAMIREO.doku 1.0.0, VAMIREO.erp 1.0.0, VAMIREO.recruiting 0.5.7,
VAMIREO.hr 0.6.4, VAMIREO.verein 0.5.4, VAMIREO.banking 0.1.0 und VAMIREO.sys (gemeinsame
Systemanforderungen)

Dieser Steckbrief ist der Ausgangspunkt für die Website. Er beschreibt nur Funktionen, die es
tatsächlich gibt. Was geplant ist, steht ausdrücklich unter „Geplant“. Offene Entscheidungen stehen
am Ende; sie werden nicht erfunden, sondern mit dem Projektverantwortlichen geklärt.

---

## 1. Worum geht es?

**VAMIREO** ist eine **selbst gehostete Softwarefamilie**, entstanden für die **Eingliederungshilfe** –
für Einrichtungen, die Menschen mit Behinderung begleiten, und ihre Werkstätten. Dazu kommen eine
Vereinsverwaltung (verein) und eine Finanzverwaltung für Haushalt und Familie (banking); deshalb
nennt die Website die Eingliederungshilfe seit 26.12.2026 nicht mehr in der Hauptüberschrift. Das frühere Gesamtsystem
ist nach Fachbereichen in **eigenständige Anwendungen** aufgeteilt. Jede hat ihre eigene
Installation, Datenbank, Anmeldung, Rechteverwaltung und Versionsnummer; alle folgen denselben
Systemanforderungen (VAMIREO.sys) und sehen deshalb gleich aus.

- Eigenentwicklung, jede Anwendung läuft auf dem eigenen Server der Einrichtung (Docker Compose)
- keine Pflicht-Anbindung an Cloud-Dienste, keine Telemetrie
- Oberfläche auf Deutsch, Ziel Barrierefreiheit nach **WCAG 2.2 AA**
- Lizenz: **GNU GPL v3 oder später** · © 2026 Thomas Warnecke
- Quellcode **öffentlich** auf GitHub (siehe §2)

### Was bedeutet VAMIREO?

| Buchstabe | Wert | Bedeutung |
| --- | --- | --- |
| **V** | Verantwortung | für Menschen und ihre individuellen Bedürfnisse |
| **A** | Assistenz | Unterstützung für ein selbstbestimmtes Leben |
| **M** | Miteinander | Zusammenarbeit von Klienten, Fachkräften und Angehörigen |
| **I** | Inklusion | gleichberechtigte Teilhabe am gesellschaftlichen Leben |
| **R** | Ressourcen | Stärken und Fähigkeiten erkennen und fördern |
| **E** | Entwicklung | individuelle Förderung und persönliche Fortschritte |
| **O** | Orientierung | Struktur, Transparenz und Sicherheit im Alltag |

Bild: `material/screenshots/vamireo-bedeutung.jpg` bzw. `material/logos/vamireo-bedeutung.webp`.

---

## 2. Die Anwendungen

| Anwendung | Inhalt | Version | Repository |
| --- | --- | --- | --- |
| VAMIREO.doku | Betreuung und Dokumentation (mit eigener Verwaltung) | 1.0.0 | github.com/tomi-w80/vamireo.doku |
| VAMIREO.erp | Warenwirtschaft und Produktion | 1.0.0 | github.com/tomi-w80/vamireo.erp |
| VAMIREO.recruiting | Bewerbermanagement | 0.5.7 | github.com/tomi-w80/vamireo.recruiting |
| VAMIREO.hr | Personal: arbeitsmedizinische Vorsorge | 0.6.4 | github.com/tomi-w80/vamireo.hr |
| VAMIREO.verein | Vereinsverwaltung | 0.5.4 | github.com/tomi-w80/vamireo.verein |
| VAMIREO.banking | Finanzverwaltung für Haushalt und Familie | 0.1.0 | github.com/tomi-w80/vamireo.banking |
| VAMIREO.sys | gemeinsame Systemanforderungen (keine eigene Anwendung) | – | github.com/tomi-w80/vamireo.sys |

Das frühere Gesamtsystem (Repository VAMIREO, **privat**, zuletzt 0.37.5) enthält weiterhin
**VAMIREO.project** (Projekte und Aufgaben); dafür gibt es noch keine eigene Anwendung.

### VAMIREO.doku 1.0.0 – für den Echtbetrieb freigegeben (15.12.2026)

Aus dem Gesamtsystem 0.37.5 herausgelöst. Abnahme abgeschlossen, Freigabe durch die Projektleitung
am 15.12.2026; im Gesamtsystem ist der Bereich doku gesperrt. Neu in 1.0.0: Lasttest (50 Nutzer,
10.000 synthetische Klienten, p95 der zentralen Ansichten höchstens 0,4 s) und Begrenzung
gleichzeitiger Anfragen gegen Überlast. Nach 1.0.0 geplant: Angleichung an die technischen
Anforderungen, E-Mail-Benachrichtigungen, erprobte WhatsApp-Anbindung.

- Alle Funktionen der Betreuungsdokumentation wie in 0.37.5: Übersicht, Meine Klienten,
  Klientenakte, Betreuungs-/Gruppen-/Schnelldokumentation, Maßnahmennachweise, Unterschriften,
  Diktieren (Whisper lokal), Verlaufsbericht und PDF, Anhänge mit Virenprüfung, Mitteilungen
  (WhatsApp optional, aus), App mit Schnelldokumentation ohne Verbindung
- Verwaltung (sys): Klienten (CSV-Import), Fachbereiche, Gruppen, Kontaktpersonen, Kataloge,
  Organisation mit Logo
- Eigene PostgreSQL-17-Datenbank, E-Mail-Warteschlange, Zwei-Faktor-Anmeldung (Pflicht für die
  Administration), Windows-Anmeldung (Kerberos, nur AES), Handbücher in der Anwendung (durchsuchbar,
  Druckansicht), Betriebsskripte (Installation, Update, verschlüsselte Sicherung, Wiederherstellung)

### VAMIREO.erp 1.0.0 – für den Echtbetrieb ab 01.01.2027 freigegeben (26.12.2026)

ERP-Fachteil aus 0.37.5; Grundausstattung aus doku 0.5.5. **Abnahme bestanden, Freigabe durch die
Projektleitung am 26.12.2026 für den Echtbetrieb ab 01.01.2027.** Offen ist nur der Probeimport der
DATEV-Datei in die Fibu (Januar 2027); bis dahin den Fibu-Export nicht produktiv nutzen. 1.0.0 ändert
gegenüber 0.8.1 keine Funktionen; 0.8.1: Kommentar bei Inventur-Abweichungen freiwillig (Pflicht
einschaltbar).

- Artikel, Lager und Lagerplätze (Reiter, Biolager), Buchen, Bestände, Stücklisten, Kunden und
  Lieferanten, Preise mit Material-/Lohnanteil, Bestellvorschläge, Bestellungen, Wareneingang,
  Angebote, Aufträge, Lieferscheine, Retouren, Rechnungen mit E-Rechnung (ZUGFeRD, XRechnung),
  Chargen, Fertigungsaufträge und -vorschläge, Röstprotokoll, Formulare, CSV-Import, Kamera-Scan
- Neu: Fachbereiche für die Standorte (erp → Einstellungen); Rollen Lager, Lagerleitung,
  ERP-Administration, ERP-Revision, Auftragsbearbeitung
- 0.3: Begleitpapiere zur Rechnung (auch in der E-Rechnung); 0.3.1: Skript „Fachdaten entfernen“
  für den Übergang in den Echtbetrieb; 0.3.2: Standard-Preisgruppe, Gegenkonto und Kostenstelle
- 0.4: Inventur (Voll-, Teil-, Erstinventur, blinde Zählung, Vier-Augen-Freigabe, Bericht)
- 0.5: E-Mail-Texte je Belegart, Fibu-Export als DATEV-Buchungsstapel; 0.5.1: Einheiten &
  Gruppen in Reitern, Rechnungsentwurf rechnet während der Eingabe
- 0.6: Lohnfertigung mit Beistellung (Artikelart „Beistellung“, Kunde als Eigentümer, Zugang
  Beistellung); 0.7: Fertigungsauftrag ohne Stückliste, Kundenartikelnummern (auf Belegen und in
  der E-Rechnung), Sammellieferschein; 0.7.1: unbenutzte Artikel löschen; 0.8: Sachkonten,
  Gegenkonto und Kostenstelle nur als Auswahl, Arbeitsgruppe je Rückmeldung
- Geplant nach 1.0.0: Mischen und Abfüllen, Rücklieferung und Schwund bei der Lohnfertigung
  (ohne Termine)

### VAMIREO.recruiting 0.5.7 – nicht produktionsbereit

Funktionen bis 0.5.1 wie bisher (Stellen, Karriereportal, Bewerberakte, Ablauf, Gespräche,
Bewerberpool, Löschkonzept, Betroffenenrechte, Beteiligung, Auswertungen mit Kleingruppenschutz,
Audit-Protokoll). Neu:

- 0.5.2: E-Mail-Eingang aus dem Bewerbungspostfach (IMAP), Übernahme nur auf Klick
- 0.5.5: Windows-Anmeldung (Kerberos), als App installierbar (keine Bewerberdaten auf dem Gerät),
  Handbuch durchsuchbar und druckbar, Zwei-Faktor für die Administration immer an
- 0.5.6: Rubrik „Bundesfreiwilligendienst“ mit Filter und Hinweisvorlage auf die externe Stelle,
  Signaturen der Ansprechpartner für den öffentlich angezeigten Kontakt
- 0.5.7: Rahmen des Karriereportals frei pflegbar (Navigation, Fußzeile, Suche im Band), damit es
  die Stellenseite der eigenen Website ersetzen kann

Geplant: Phase 6 Qualitätssicherung und Abnahme. Das Karriereportal ist der Website der ersten
Einrichtung nachempfunden; die Website zeigt deshalb **kein Bild des Portals**.

### VAMIREO.hr 0.6.4 – nicht produktionsbereit

Personalanwendung; erstes Modul „Arbeitsmedizinische Vorsorge und Gesundheitsangebote“. Führt eine
organisatorische Vorsorgekartei, speichert keine Diagnosen oder Befunde, trifft keine Entscheidungen.

- 0.1: Maßnahmenkatalog, Tätigkeitsprofile, betriebsärztliche Dienste, Beschäftigte (CSV-Import),
  Fristberechnung nach AMR 2.1 mit Quelle und Rechenweg (Klärfall statt angenommener Frist),
  Angebote/Veranlassungen, Quittierung, Übersicht 30/60/90 Tage, Status je Bereich,
  Jahresvorschau, Erinnerungen
- 0.2: Termine mit Kapazität, Textvorlagen, PDF-Briefpapier, Schreiben mit Freigabe und Versand,
  Rückläufer
- 0.3: QR-Code im Schreiben, mobile Quittierung für Betriebsärzte, Vorsorgebescheinigung als Datei
- 0.4: Jahresplanung mit Abstimmung und Freigabe
- 0.5: Auswertungen (PDF/XLSX/CSV), Behördenexport, Aufbewahrungsfristen mit Vier-Augen-Freigabe,
  Löschprüfung, Löschsperren, Löschprotokoll, Prüfeinsicht Datenschutz
- 0.6: Betriebsskripte, automatisierter Wiederherstellungstest; 0.6.2: „?“-Hilfe öffnet den
  passenden Handbuchabschnitt; 0.6.3: Virenprüfung aller Uploads (auch Logo und Profilbilder);
  0.6.4: Windows-Anmeldung bei vielen AD-Gruppen (große Kerberos-Tickets)

Offen: Abnahme in der Umgebung des Auftraggebers.

### VAMIREO.verein 0.5.4 – nicht produktionsbereit

Eigenständige Vereinsverwaltung (seit 21.12.2026), Grundausstattung aus recruiting 0.5.6.
Navigationsfarbe dunkles Violett. Das README nennt die bisherige Vereinssoftware beim Namen; die
Website spricht nur von der „bisherigen Vereinssoftware“ (keine Fremdprodukte). Es besteht **keine
Verbindung zu einer Bank**; der Bankabruf ist nur als gekennzeichnete Simulation enthalten.

- 0.1–0.2: Grundausstattung, Vereinsstammdaten, Mitglieder und Kontakte, Import aus der bisherigen
  Vereinssoftware mit Probelauf und Rückexport, Betriebsskripte
- 0.3.0–0.3.6: Beiträge und Spenden, Rechnungsentwürfe, Festschreiben, Storno, PDF mit GiroCode,
  Versand und Druckliste, Erlöse mit Steuerausweis
- 0.3.7: Funktionen im Verein, Bankverbindungen, Importformat „Mitgliederliste (CSV)“; 0.3.8–0.3.9:
  E-Rechnung für Rechnungen über Erlöse, ZUGFeRD als Voreinstellung
- 0.4.0: Vereinskonten, Kassenbuch, offene Posten; 0.4.1: Kontoauszug-Import aus Dateien;
  0.4.2: SEPA-Mandate und Lastschriftdatei (Upload durch den Verein); 0.4.3: Zuordnungsvorschläge
  und Umbuchungen; 0.4.4: Bankabruf als Simulation mit PIN und TAN-Freigabe
- 0.5.0: Klassifikation und Buchungen mit Teilpositionen; 0.5.1: Vorbelegung, Festschreiben mit
  Belegnummer, Korrektur mit Verlauf, Periodenabschluss; 0.5.2: Belege mit Virenprüfung und
  verschlüsselter Ablage, Belegstatus; 0.5.3: Auswertungen, Jahresübersicht, Kassenbericht und
  Export für die Kassenprüfung, Rolle „Kassenprüfung“; 0.5.4: Förderprojekte mit Nachweispaket

Geplant (ohne Termine): Löschliste und Auskunft (0.5.5 vorgeschlagen); echter Bankabruf (FinTS) nach
Freigabe; 0.6 Mitgliederportal; 0.7 Mahnwesen, Serienbriefe u. a.; 0.9 Testmigration,
Parallelbetrieb; 1.0.0 nach Abnahme.

### VAMIREO.banking 0.1.0 – nicht produktionsbereit

Eigenständige Finanzverwaltung für Haushalt und Familie (seit 26.12.2026). Navigationsfarbe
`#002B66`, Akzent `#4FE3DA`. Das Pflichtenheft nennt konkrete Banken und ein Fremdprodukt als
funktionales Vorbild; die Website nennt beides nicht.

- 0.1.0: Konten (acht Kontoarten, Anfangssaldo mit Datum, Gruppe, Farbe, Gesamtsaldo; bei
  Kreditkarten nur die letzten vier Ziffern), Personen und Kontenfreigaben (Eltern sehen alle
  Konten, Kinder und Mitlesende nur freigegebene, Stufen Sehen/Bearbeiten/Verwalten), „Was sieht …?“,
  Zwei-Faktor für alle bei jeder Anmeldung, Systemadministration ohne Kontenzugriff, Grundausstattung
- Geplant (ohne Termine): 0.2 Buchungen und Import aus CSV, Excel und PDF; 0.3 Kategorien,
  Aufteilung, Regeln, Umbuchungen; 0.4 Bankabruf über FinTS (nur lesend); 0.5 Auswertungen, Export,
  Budgets, Benachrichtigungen; 0.9 Parallelbetrieb, Sicherheitsprüfung; 1.0.0 nach Abnahme

### VAMIREO.sys – gemeinsame Systemanforderungen

Keine Anwendung, sondern die Anforderungen, die jede Anwendung erfüllt: Kopfzeile und Navigation,
eigener sys-Bereich, Organisation und Logo, Active Directory, lokale Administration mit
Zwei-Faktor, Windows-Anmeldung, E-Mail-Versand, Software-Info, Changelog, Handbuch, App (PWA),
Links zwischen den Anwendungen.

---

## 3. Technik und Betrieb (für IT-Verantwortliche)

| Thema | VAMIREO-Anwendungen |
| --- | --- |
| Betrieb | je Anwendung eigene Installation mit Docker Compose; eigener Server bzw. VM hinter eigenem Reverse Proxy; mehrere Anwendungen auf einem Host möglich |
| Bausteine | Python/FastAPI, PostgreSQL, React/TypeScript; je nach Anwendung ClamAV, Whisper, Celery/Redis |
| Daten | je Anwendung eigene Datenbank auf dem eigenen Server; keine Telemetrie |
| Zugriff | Browser auf PC, Tablet und Smartphone; als App installierbar (PWA) |
| Anmeldung | lokale Konten, Active Directory (LDAPS), Windows-Anmeldung (Kerberos); Zwei-Faktor für die Administration |
| Betriebsskripte | Installation, Update, verschlüsselte Sicherung, Wiederherstellung, Deinstallation |
| Lizenz | GNU GPL v3 oder später |

---

## 4. Stand und Reifegrad – bitte ehrlich darstellen

- **VAMIREO.doku 1.0.0 ist für den Echtbetrieb freigegeben** (15.12.2026).
- **VAMIREO.erp 1.0.0 ist für den Echtbetrieb ab 01.01.2027 freigegeben** (26.12.2026); der
  Fibu-Export erst nach dem Probeimport im Januar 2027.
- **recruiting, hr, verein und banking sind nicht für echte Daten freigegeben**; erprobt wird nur mit
  erfundenen Testdaten. recruiting: Phase 6 (QS und Abnahme) · hr: Abnahme beim Auftraggeber ·
  verein: 1.0.0 nach Probeübernahme, Parallelbetrieb und Abnahme · banking: 1.0.0 nach Abnahme
- Die Website darf recruiting, hr, verein und banking nicht als „fertig für den Produktivbetrieb“ bewerben.

---

## 5. Marke und Gestaltung

- **Logos** (WebP) in `material/logos/`: `vamireo.webp` (Gesamtmarke), `vamireo-doku.webp`,
  `vamireo-erp.webp`, `vamireo-recruiting.webp`, `vamireo-hr.webp`, `vamireo-verein.webp`, `vamireo-banking.webp`, `vamireo-sys.webp`,
  `vamireo-bedeutung.webp` (`vamireo-project.webp` wird auf der Website nicht mehr verwendet)
- **Farben der Anwendung**
  - Interaktion/Primär: `#0069B4`, kräftig: `#004F88` (Überschriften, Links)
  - Hintergrund: `#F3F6FA`, Flächen: `#FFFFFF`, Text: `#1A1F26`, gedämpft: `#4A5562`
  - Modulfarben der Seitenleiste: doku `#0D3D30` (Akzent `#3FD6A8`), erp `#0A4047`
    (Akzent `#5EE6E0`), sys `#0C2C52` (Akzent `#66B2FF`); Website zusätzlich recruiting `#124249`
    (Akzent `#5EE5DF`), hr `#3B2455` (Akzent `#F0C2FF`) und verein `#3A1D5C` (Akzent `#6FE0DC`,
    nach der Schriftfarbe im Logo) und banking `#002B66` (Akzent `#4FE3DA`, aus der Anwendung)
- **Schrift**: Systemschrift (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`) –
  keine Webfonts von fremden Servern
- **Tonalität**: klar, freundlich, auf Augenhöhe; Fachbegriffe der Eingliederungshilfe ja,
  IT-Jargon nur im Technik-Teil

---

## 6. Bildmaterial

Alle Bildschirmfotos zeigen **ausschließlich Demodaten** und wurden vor der Veröffentlichung
gesichtet. Format 1600 × 1000 px, auf der Website als WebP (800 und 1600 px breit).

- **doku** (`doku-*`) und **Rahmen** (`rahmen-*`): aus `docs/bilder` von VAMIREO.doku, unverändert
  (Kopfzeile ohne Einrichtungsnamen)
- **erp** (`erp-*`): aus `docs/bilder` von VAMIREO.erp; der Organisationsname „Lebenshilfe
  Musterkreis gGmbH“ in der Kopfzeile ist auf der Website ausgeblendet (weiße Fläche),
  `kunde-warenwirtschaft` auf die oberen 1000 px beschnitten; am 18.12.2026 ergänzt um
  Inventur, Begleitpapiere und Fibu-Export (Version 0.5.1), am 22.12.2026 um Beistellung,
  Kundenartikelnummern, Sammellieferschein und Sachkonten (Version 0.8.0), ebenso behandelt
  (`beistellung` auf die oberen 1000 px beschnitten)
- **recruiting** (`recruiting-*`): am 10.12.2026 (Version 0.5.1) aus einer lokalen
  Testinstallation mit erfundenen Demodaten erzeugt (Organisation „Musterwerkstatt gGmbH“)
- **hr** (`hr-*`): am 15.12.2026 (Version 0.6.2) aus einer lokalen Testinstallation mit
  erfundenen Demodaten erzeugt (Organisation „Musterwerkstatt gGmbH“)
- **verein** (`verein-*`): am 22.12.2026 (Version 0.3.6) aus einer lokalen Testinstallation mit
  erfundenen Demodaten erzeugt (Verein „Musterverein e. V.“, Adressen in „Musterstadt“,
  Beispiel-IBAN); keine Ansicht, die die bisherige Vereinssoftware beim Namen nennt. Für 0.4–0.5
  (Finanzen, Buchhaltung) gibt es noch keine Bilder
- **banking** (`banking-*`): am 26.12.2026 (Version 0.1.0) aus einer lokalen Testinstallation mit
  erfundenem Haushalt (Erika, Jan und Lena Meier, „Musterbank“); IBANs vor der Aufnahme entfernt,
  Kreditkarte nur mit erfundenen letzten vier Ziffern
- Logos recruiting, hr, verein und banking: Originallogo nur beschnitten (weißer Rand) und verkleinert

Werbeclip (`tools/werbeclip`, 99 s, ohne Ton): am 26.12.2026 aktualisiert (doku 1.0.0, erp 1.0.0,
recruiting 0.5.7, hr 0.6.4, verein 0.5.4, banking 0.1.0), nur aus den Website-Bildern (Demodaten) und
Texten dieses Steckbriefs; auf der Startseite im Abschnitt „VAMIREO in 100 Sekunden“.

---

## 7. Aufbau der Website

1. **Start**: Softwarefamilie, Kernpunkte
2. **Anwendungen**: Kacheln doku, erp, recruiting, hr, verein, banking mit Version; je Anwendung ein Abschnitt mit
   Statusbox, Funktionen, Bildern, Geplantem und Link auf den Quellcode
3. **Gemeinsamer Rahmen**: VAMIREO.sys
4. **Werte**: die Bedeutung von VAMIREO
5. **Technik & Datenschutz** mit Tabelle der Repositorys
6. **Stand & Fahrplan** je Anwendung
7. **Kontakt**, **Impressum**, **Datenschutzerklärung**

Statische Website ohne Cookies, Tracking und Inhalte fremder Server. Links auf GitHub sind normale
Verweise; GitHub wird erst beim Anklicken aufgerufen.

---

## 8. Offene Entscheidungen (vor oder während des Baus klären)

1. **Hosting**: eigener Server hinter dem vorhandenen Reverse Proxy, oder Webhoster? Wie wird
   veröffentlicht (z. B. automatisch aus diesem Repository)?
2. **Zielgruppe**: Einrichtungen/Träger als mögliche Nutzer, IT-Verantwortliche, Entwickler – oder
   alle? Davon hängen Tonalität und Gewichtung ab.
3. **Quellcode**: Das Produkt-Repository ist derzeit **privat**. Soll die Website auf den Quellcode
   verweisen (GPL), oder erst später? Bis dahin keinen Link auf den Quellcode setzen.
4. **Erste Einrichtung nennen?** Das README nennt den ersten Einsatzort. Ob und wie die Einrichtung
   öffentlich genannt wird, muss sie selbst freigeben.
5. **„Lebenshilfe“ in den Bildern**: Die Demodaten heißen „Lebenshilfe Musterkreis gGmbH“.
   „Lebenshilfe“ ist der Name eines bestehenden Verbands. Für eine öffentliche Website ggf. neue
   Bildschirmfotos mit neutralem Namen (z. B. „Musterwerkstatt gGmbH“) erzeugen.
6. **Kontakt**: welche Adresse (z. B. Helpdesk-Adresse aus dem README oder eine neue
   `@vamireo.de`-Adresse), Kontaktformular ja/nein (Formular braucht Datenschutzhinweise und
   Verarbeitung auf dem eigenen Server)?
7. **Impressum und Datenschutzerklärung**: Wer ist Anbieter der Website (Privatperson oder
   Organisation)? Inhalte rechtlich prüfen lassen.
8. **Demo**: Soll es eine öffentliche Demo mit Demodaten geben, oder nur Bilder?
9. **Lizenz der Website**: Code der Website und Texte/Bilder (z. B. GPL für Code, Bilder
   © Thomas Warnecke)?
10. **Sprache**: nur Deutsch, oder später auch Englisch?

### Entscheidungen vom 28.11.2026 (für den ersten Entwurf)

| Nr. | Entscheidung |
| --- | --- |
| 1 | **Hosting**: eigener Docker-Container (nginx, statisch) hinter dem vorhandenen nginx-Reverse-Proxy mit Let's Encrypt. Veröffentlichung vorerst per `git pull && docker compose up -d --build` auf dem Server; Automatisierung offen. |
| 2 | **Zielgruppe**: Einrichtungen/Träger zuerst; IT-Verantwortliche im Abschnitt „Technik & Datenschutz“; Entwickler nur kurz (Open Source). |
| 3 | **Quellcode**: noch kein Link. Die Website nennt die GPL und sagt, dass der Quellcode derzeit nicht öffentlich ist. |
| 4 | **Erste Einrichtung**: wird nicht genannt; neutral „eine Werkstatt mit Kaffeerösterei“. |
| 5 | **„Lebenshilfe“ in den Bildern**: der Name wird in den Web-Bildern grafisch durch „Musterwerkstatt gGmbH“ ersetzt (`tools/neutralisieren.py`). Neue Bildschirmfotos mit neutralem Namen bleiben wünschenswert. |
| 6 | **Kontakt**: nur E-Mail, kein Formular. Adresse `kontakt@vamireo.de` (bestätigt, auch im Impressum). |
| 7 | **Anbieter**: Thomas Warnecke als Privatperson. Impressum und Datenschutzerklärung übernehmen die Angaben und Texte von www.warnecke.xyz (Stand 28.11.2026), ergänzt um Lizenz- und TLS-Hinweise. E-Mail im Impressum: `kontakt@vamireo.de`. Server-Logs werden 30 Tage gespeichert. Aufsichtsbehörde wird (wie auf www.warnecke.xyz) nicht namentlich genannt; ggf. rechtlich prüfen lassen. |
| 8 | **Demo**: keine öffentliche Demo, nur Bilder; Vorführung auf Anfrage per E-Mail. |
| 9 | **Lizenz der Website**: Code GPL-3.0-or-later; Texte, Bilder, Logos © Thomas Warnecke, alle Rechte vorbehalten. |
| 10 | **Sprache**: vorerst nur Deutsch. |

### Entscheidungen vom 10.12.2026 (VAMIREO.recruiting)

| Nr. | Entscheidung |
| --- | --- |
| 11 | **VAMIREO.recruiting auf die Website**: ja. Die Arbeit ist von Thomas Warnecke; Darstellung unter GPL-3.0-or-later, © Thomas Warnecke. |
| 12 | **Einrichtung**: wird auch bei recruiting nicht genannt; die Bilder zeigen „Musterwerkstatt gGmbH“. |
| 13 | **Quellcode**: kein Link auf das Repository VAMIREO.recruiting. |
| 14 | **Bildschirmfotos**: selbst erzeugt aus einer lokalen Testinstallation mit erfundenen Demodaten. |
| 15 | **Logo**: Originallogo nur beschnitten (weißer Rand) und verkleinert, sonst unverändert. |
| 16 | **Darstellung**: eigenständige Anwendung, technisch getrennt, optisch im gleichen Stil wie VAMIREO. |

### Entscheidungen vom 15.12.2026 (Softwarefamilie)

| Nr. | Entscheidung |
| --- | --- |
| 17 | **Aufteilung**: VAMIREO ist keine zusammenhängende Software mehr, sondern eine Familie eigenständiger Anwendungen (doku, erp, recruiting, hr); die Website wird entsprechend umgestaltet. |
| 18 | **Quellcode**: Die Repositorys der Anwendungen und VAMIREO.sys sind öffentlich; die Website verlinkt sie. Damit sind Nr. 3 und Nr. 13 überholt. |
| 19 | **Einrichtung**: wird weiterhin nicht genannt (gilt auch für hr). |

### Entscheidungen vom 22.12.2026 (VAMIREO.verein)

| Nr. | Entscheidung |
| --- | --- |
| 20 | **Neue Anwendung**: VAMIREO.verein kommt als fünfte Anwendung der Familie auf die Website (Auftrag vom 22.12.2026). |

### Entscheidungen vom 26.12.2026 (VAMIREO.banking)

| Nr. | Entscheidung |
| --- | --- |
| 21 | **Neue Anwendung**: VAMIREO.banking kommt als sechste Anwendung mit eigenem Abschnitt auf die Website (Antwort vom 26.12.2026). Weil banking für Haushalte gedacht ist, lautet die Hauptüberschrift jetzt „Eine selbst gehostete Softwarefamilie“; die Herkunft aus der Eingliederungshilfe steht im Einleitungstext. |

### Noch offen (Stand 26.12.2026)

- **VAMIREO.project**: Projekte und Aufgaben gibt es nur im privaten Gesamtsystem. Wird project eine
  eigene Anwendung der Familie, und soll die Website es bis dahin erwähnen? Derzeit nur ein Satz im
  Abschnitt „Stand“.
- **erp-Bilder**: neue Bildschirmfotos mit neutralem Organisationsnamen statt Ausblendung?
