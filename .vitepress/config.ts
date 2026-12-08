import { defineConfig, loadEnv } from 'vite'

// https://vitepress.dev/reference/site-config
export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), '');
	return {
		// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
		base: env.BASE === undefined ? '/SVWS-Dokumentation/' : env.BASE,
		title: 'SVWS-Dokumentation',
		description: 'Dokumentation SVWS-Server NRW, Installation und Entwicklung',
		lastUpdated: true,
		themeConfig: {
			outline: {
				label: 'Auf dieser Seite',
			},
			docFooter: {
				next: 'Nächste Seite',
				prev: 'Vorherige Seite',
			},
			lastUpdated: {
				text: 'Diese Seite wurde zuletzt bearbeitet am',
				formatOptions: {
					dateStyle: 'full',
					timeStyle: 'medium',
				},
			},
			search: {
				provider: 'local',
			},
			nav: [
				{
					text: 'Benutzerhandbücher',
					items: [
						{ text: 'SVWS-Client', link: '/svws-client/' },
						{ text: 'SVWS-AdminClient', link: '/adminclient/' },
						{ text: '', items: [
							{ text: 'SVWS-WebNotenManager', link: '/svws-wenom/' },
							{ text: 'SVWS-GradeHub', link: '/svws-module/svws-gradehub/' },
							{ text: 'SVWS-Konferenz', link: '/svws-module/svws-konferenzuebersicht/' },
							{ text: 'SVWS-Prognos', link: '/svws-module/svws-prognos/' },
							{ text: 'SVWS-WebLuPO', link: '/svws-weblupo/' },
						] },
					] },
				{ text: 'Administration',
					items: [
						{ text: 'Installation', link: '/deployment/' },
						{ text: 'FAQ', link: '/deployment/FAQ.md' },
						{ text: 'Roadmap', link: '/deployment/roadmap.md' },
					] },

				{ text: 'Entwicklung',
					items: [
						{ text: 'SVWS-Server', link: '/development/SVWS-Server/'},
						{ text: 'Entwicklungsumgebungen', link: '/development/Entwicklungsumgebungen/'},
						{ text: 'API', link: '/development/API/'},
						{ text: 'FAQs Development', link: '/development/FAQ/' },
						{ text: 'SVWS-Server bei GitHub', link: 'https://github.com/SVWS-NRW/SVWS-Server/' },
						{ text: ' ', items: [
							{ text: 'Projekte', link: '/projekte/' },
						] },
						{ text: 'Mitarbeit', link: '/teamarbeit/' },
						{ text: 'Schulungen', link: '/schulungen/' },
					] },
				{text: 'Impressum', link: 'index.md'}
				],
            socialLinks: [
                { icon: 'github', link: 'https://github.com/SVWS-NRW/SVWS-Dokumentation' },
            ],
            sidebar: {
				'/adminclient': [
					{ text: '', items: [
						{ text: 'SVWS-AdminClient', link: '/adminclient/' },
						{ text: 'Bedienungkonzept', link: '/adminclient/bedienkonzept/', collapsed: true},
						{ text: 'Apps', link: '/adminclient/apps/', collapsed: false, items: [
							{ text: 'Schemata & Migration', link: '/adminclient/apps/schemata/' },
							{ text: 'Schema-Neuanlage', link: '/adminclient/apps/schemata/schema_neu.md' },
							{ text: 'Konfiguration', link: '/adminclient/apps/konfiguration/' },
						] },
						{ text: 'Anleitungen', link: '/adminclient/anleitungen/', collapsed: false, items: [
							{ text: 'Kurzanleitung Migration', link: '/adminclient/anleitungen/kurzanleitung_migration.md' },
						] },
					] },
				],
				'/schulungen': [
					{ text: '', items: [
						{ text: 'Schulungen', link: '/schulungen/' },
					] },
				],
				'/teamarbeit': [
					{ text: '', items: [
						{ text: 'Teamarbeit', link: '/teamarbeit/', collapsed: false, items: [
							{ text: 'Git Workflow', link: '/teamarbeit/workflow/' },
						] },
					] },
				],
				'/projekte': [
					{ text: '', items: [
						{ text: 'Projekte', link: '/projekte/', collapsed: false, items: [
							{ text: 'ASD-Statistik', link: '/projekte/ASD-Statistik/' },
							{ text: 'Schulbewerbung.de', link: '/projekte/Schulbewerbung.de/' },
							{ text: 'xSchule', link: '/projekte/xSchule/' },
						] },
					] },
				],
				'/development': [
					{ text: '', items: [
						{ text: 'SVWS-Server', link: '/development/SVWS-Server/', collapsed: true, items: [
							{ text: 'svws-core', link: '/development/SVWS-Server/svws-core/' },
							{ text: 'svws-db', link: '/development/SVWS-Server/svws-db/' },
							{ text: 'svws-db-utils', link: '/development/SVWS-Server/svws-db-utils/' },
							{ text: 'svws-module-dav-api', link: '/development/SVWS-Server/svws-module-dav-api/', collapsed: true, items: [
								{ text: 'Beschreibung CalDav', link: 'development/SVWS-Server/svws-module-dav-api/CalDav-Anwender-Doku/' },
								{ text: 'CalDav Limitierungen', link: '/development/SVWS-Server/svws-module-dav-api/caldav-limitierungen/' },
								{ text: 'Beschreibung CardDav', link: '/development/SVWS-Server/svws-module-dav-api/carddav-beschreibung der implementierung/' },
								{ text: 'CardDav Limitierungen', link: '/development/SVWS-Server/svws-module-dav-api/carddav-limitierungen/' },
							] },
							{ text: 'svws-openapi', link: '/development/SVWS-Server/svws-openapi/' },
							{ text: 'svws-server-app', link: '/development/SVWS-Server/svws-server-app/' },
							{ text: 'svws-transpile', link: '/development/SVWS-Server/svws-transpile/' },
						] },
						{ text: 'Entwicklungsumgebungen', link: '/development/Entwicklungsumgebungen/', collapsed: true, items: [
							{ text: 'Eclipse', link: '/development/Entwicklungsumgebungen/Eclipse/' },
							{ text: 'IntelliJ', link: '/development/Entwicklungsumgebungen/IntelliJ/' },
							{ text: 'macOS', link: '/development/Entwicklungsumgebungen/macOS/' },
							{ text: 'VS-Code', link: '/development/Entwicklungsumgebungen/VS-Code/' },
							{ text: 'Coding Guidlines', link: '/development/Entwicklungsumgebungen/Coding-Guidlines' },
							{ text: 'Code Styles', link: '/development/Entwicklungsumgebungen/Code-Styles' },
						],
						},
						{ text: 'API', link: '/development/API/' , collapsed: true, items: [
							{ text: 'Server API', link: '/development/API/server/index.md' },
							{ text: 'Externe API', link: '/development/API/external/index.md',collapsed: true, items: [
								{ text: 'Lernplattformen', link: '/development/API/external/lernplattformen.md' },
								{ text: 'externe Notenmanager', link: '/development/API/external/notenmanager.md' },
							] },
							{ text: 'Privileged API', link: '/development/API/privileged/index.md' },
							{ text: 'Kataloge API', link: '/development/API/kataloge/index.md' },
						],
						},
						{ text: 'SVWS-Server bei GitHub', link: 'https://github.com/SVWS-NRW/SVWS-Server/' },
						{ text: 'FAQs Development', link: '/development/FAQ/' },
					] },
				],
				'/deployment': [
					{ text: '', items: [
						{ text: 'Installation', link: '/deployment/' },
						{ text: 'IT-Umgebungen', link: '/deployment/IT-Umgebungen/' },
						{ text: 'Installationsmethoden', link: '/deployment/installationsmethoden.md', collapsed: false, items: [
							{ text: 'Linux-Installer', link: '/deployment/Linux-Installer/' },
							{ text: 'Docker-Container', link: '/deployment/Docker/' },
							{ text: 'Windows-Installer', link: '/deployment/Windows-Installer/' },
//							{ text: 'Testserver', link: '/deployment/Testserver/' },
						] },
						{ text: 'Einrichtung', link: '/deployment/Einrichtung/' },
						{ text: 'Datenmigration', link: '/deployment/Datenmigration/' },
						{ text: 'Datensicherung', link: '/deployment/Datensicherung/' },
						{ text: 'Updates', link: '/deployment/UpdateSVWS' },
						{ text: 'SVWS-Tools', link: '/deployment/svws-tools/'},
						{ text: 'Schulungsserver', link: '/deployment/Schulungsserver/'},
						{ text: 'SchILD-NRW-3', link: '/deployment/Schild-NRW3/' },
						{ text: 'FAQ', link: '/deployment/FAQ.md' },
						{ text: 'Roadmap', link: '/deployment/roadmap.md' },
					] },
				],
				'/svws-module/svws-gradehub' : [
					{ text: '', items: [
						{ text: 'SVWS-GradeHub', link: '/svws-module/svws-gradehub/',  collapsed: false, items: [
							{ text: 'Lehrkraft-Handbuch', link:'/svws-module/svws-gradehub/bh_starten.md', collapsed: false, items: [
								{ text: 'Nutzerinstallation/Login', link:'/svws-module/svws-gradehub/bh_starten.md' },
								{ text: 'Leistungsdaten eintragen', link: '/svws-module/svws-gradehub/bh_gradehub_verwenden.md' },
							] },
							{ text: 'Schul-Administration', link: '/svws-module/svws-gradehub/administration_noten.md', collapsed: false, items: [
								{ text: 'Installation', link: '/svws-module/svws-gradehub/installation.md' },
								{ text: 'Notendateien erzeugen & einlesen', link: '/svws-module/svws-gradehub/administration_noten.md' },

							] },
						] },
					] },
				],
				'/svws-module/svws-konferenzuebersicht' : [
					{ text: '', items: [
						{ text: 'SVWS-Konferenzübersicht', link: '/svws-module/svws-konferenzuebersicht/',  collapsed: false, items: [
							{ text: 'Login - Lokal und Server', link: '/svws-module/svws-konferenzuebersicht/login.md' },
							{ text: 'Verwendung in der Konferenz', link: '/svws-module/svws-konferenzuebersicht/verwendung.md' },
							{ text: 'Installation', link: '/svws-module/svws-konferenzuebersicht/installation.md' },
							{ text: 'Fehlerbehebung', link: '/svws-module/svws-konferenzuebersicht/fehlerbehebung.md' },
							{ text: 'Hinweise zum Datenschutz', link: '/svws-module/svws-konferenzuebersicht/datenschutz.md' },
						] },
					] },
				],
				'/svws-module/svws-prognos' : [
					{ text: '', items: [
						{ text: 'SVWS-Prognos', link: '/svws-module/svws-prognos/',  collapsed: false, items: [
							{ text: 'Verbindung mit dem Server', link: '/svws-module/svws-prognos/server_verbinden.md' },
							{ text: 'Übersicht SVWS-Prognos', link: '/svws-module/svws-prognos/prognos.md' },
							{ text: 'Jahrgangsprognosen', link: '/svws-module/svws-prognos/prognose_jahrgang.md' },
							{ text: 'Manuelle Prognosen', link: '/svws-module/svws-prognos/prognose_manuell.md' },
							{ text: 'Installation', link: '/svws-module/svws-prognos/installation.md' },
							{ text: 'Begriffe, Konventionen und Fehlersuche', link: '/svws-module/svws-prognos/fehlerbehandlung.md'},
						] },
					] },
				],
				'/svws-weblupo' : [
					{ text: '', items: [
						{ text: 'SVWS-WebLuPO', link: '/svws-weblupo/', collapsed: false, items: [
							{ text: 'Installation', link: '/svws-weblupo/weblupo_installation.md' },
							{ text: 'Lehrkrafthandreichung', link: '/svws-weblupo/weblupo_handbuch.md' },
							{ text: 'Schülerhandreichung', link: '/svws-weblupo/weblupo_schueler.md' },
						] },
					] },
				],
				'/svws-wenom' : [
					{ text: '', items: [
						{ text: 'SVWS-WeNoM', link: '/svws-wenom/index.md' },
						{ text: 'Handbuch Lehrkräfte', link: '/svws-wenom/benutzerhandbuch_lehrkraefte/index.md', collapsed: false, items: [
							{ text: 'Erste Anmeldung', link: '/svws-wenom/benutzerhandbuch_lehrkraefte/erste_anmeldung.md'},
							{ text: 'Menüstruktur', link: '/svws-wenom/benutzerhandbuch_lehrkraefte/menuestruktur.md'},
							{ text: 'Ansichten', link: '/svws-wenom/benutzerhandbuch_lehrkraefte/standardansicht.md', collapsed: true, items: [
							    { text: 'Rollenansichten', link: '/svws-wenom/benutzerhandbuch_lehrkraefte/rollenansichten.md'},
							    { text: 'Fachlehrkräfte', link: '/svws-wenom/benutzerhandbuch_lehrkraefte/anleitung_fachlehrkraefte.md'},
							    { text: 'Klassenlehrkräfte', link: '/svws-wenom/benutzerhandbuch_lehrkraefte/anleitung_klassenlehrkraefte.md'},
							    { text: 'Weitere Ansichten', link: '/svws-wenom/benutzerhandbuch_lehrkraefte/anleitung_weitere_ansichten.md'},
							] }, //items Ansichten 						
							{ text: 'Zwei-Faktor-Authentifizierung', link: '/svws-wenom/benutzerhandbuch_lehrkraefte/2fa/index.md' },
						] }, //items handbuch lehrkraefte
						{ text: 'Installation des Servers', link: '/svws-wenom/installation/index.md', collapsed: false, items: [
							{ text: 'Installationsanleitung', link: '/svws-wenom/installation/installation.md' },
							{ text: 'Ersteinrichtung', link: '/svws-wenom/installation/ersteinrichtung.md' },
							{ text: 'Hosterspezifische Anleitungen',link: '/svws-wenom/hoster_installation/', collapsed: true, items: [
								{ text: '1blu', link: '/svws-wenom/hoster_installation/1blu.md' },
								{ text: 'All-Inkl', link: '/svws-wenom/hoster_installation/all-inkl.md' },
								{ text: 'Hosteurope', link: '/svws-wenom/hoster_installation/hosteurope.md' },
								{ text: 'Netcup', link: '/svws-wenom/hoster_installation/netcup.md' },
								{ text: 'Strato', link: '/svws-wenom/hoster_installation/strato.md' },
								{ text: 'Eigener Webserver', link: '/svws-wenom/installation/installation_webserver.md' },
							] },
							{ text: 'mehrere Mandanten', link: '/svws-wenom/installation/mehrereMandanten.md' },
						] },
						{ text: 'Schulische Verwaltung des Servers', link: '/svws-wenom/benutzerhandbuch_administration/index.md', collapsed: false, items: [
							{ text: 'Überblick', link: '/svws-wenom/benutzerhandbuch_administration/ueberblick_administration.md'},
							{ text: 'Verbindung konfigurieren', link: '/svws-wenom/benutzerhandbuch_administration/verbindung_wenom_einrichten.md', collapsed: true, items: [
							    { text: 'einrichten', link: '/svws-wenom/benutzerhandbuch_administration/verbindung_einrichten.md'},
								{ text: 'prüfen', link: '/svws-wenom/benutzerhandbuch_administration/verbindung_pruefen.md'},
								{ text: 'löschen', link: '/svws-wenom/benutzerhandbuch_administration/verbindung_loeschen.md'},
							   ] }, //items Verbindung konfigurieren
							{ text: 'Notenmodul konfigurieren', link: '/svws-wenom/benutzerhandbuch_administration/konfiguration_notenmodul.md',  collapsed: true, items: [
							    { text: 'Anzeige anpassen', link: '/svws-wenom/benutzerhandbuch_administration/konfiguration_notenmodul_darstellung.md'},
								{ text: 'Benutzerrechte anpassen', link: '/svws-wenom/benutzerhandbuch_administration/konfiguration_notenmodul_benutzerrechte.md'},
                                { text: 'Übernahme für WeNoM', link: '/svws-wenom/benutzerhandbuch_administration/konfiguration_notenmodul_wenom.md'},
							] }, //items Konfiguration Notenmodul	
							{ text: 'Synchronisation SVWS - WeNoM', link: '/svws-wenom/benutzerhandbuch_administration/synchronisation_svws_wenom.md', collapsed: true, items: [
							    { text: 'Daten abgleichen', link: '/svws-wenom/benutzerhandbuch_administration/synchronisation_daten_abgleichen.md'},
								{ text: 'Daten entfernen', link: '/svws-wenom/benutzerhandbuch_administration/synchronisation_daten_loeschen.md'},
							] }, //items Synchronisation SVWS - WeNoM
							{ text: 'Zugänge für Lehrkräfte', link: '/svws-wenom/benutzerhandbuch_administration/zugaenge_lehrkraefte.md', collapsed: true, items: [
							    { text: 'Zugänge einrichten', link: '/svws-wenom/benutzerhandbuch_administration/zugaenge_lk_einrichten.md'},
								{ text: 'Zugänge zurücksetzen', link: '/svws-wenom/benutzerhandbuch_administration/zugaenge_lk_zuruecksetzen.md'},
							] }, //items Synchronisation SVWS - WeNoM
						] }, //items handbuch administration
						{ text: 'Geschäftsprozesse WeNoM', link: '/svws-wenom/geschaeftsprozesse.md' },
					] },
				],
				'/svws-client': [
					{ text: '', items:
						[
							{ text: 'SVWS-Client', link: '/svws-client/' },
							{ text: 'Einführung', link: '/svws-client/einfuehrung.md', collapsed: false, items: [
								{ text: 'Was ist neu?', link: '/svws-client/dokumentationsartikel/änderungen/' },
								{ text: 'Bedienung im Browser', link: '/svws-client/dokumentationsartikel/' },
								{ text: 'Navigation über die Tastatur', link: '/svws-client/dokumentationsartikel/tastaturnavigation' },
								{ text: 'Wo bekomme ich Hilfe?', link: '/svws-client/dokumentationsartikel/supportkonzept/' },
							] },
							{ text: 'Programmoberfläche', link: '/svws-client/apps/', collapsed: false, items: [
								{ text: 'Aktueller Benutzer', link: '/svws-client/apps/aktuellernutzer/' },
								{ text: 'Schule', link: '/svws-client/apps/schule/', collapsed: true, items: [
									{ text: 'Allgemein', link: '/svws-client/apps/schule/allgemein/stammdaten/', collapsed: true, items: [
										{ text: 'Stammdaten der Schule', link: '/svws-client/apps/schule/allgemein/stammdaten/' },
									] },
									{ text: 'Kataloge', link: '/svws-client/apps/schule/kataloge/', collapsed: true, items: [
										//{ text: 'Abteilungen', link: '/svws-client/apps/schule/kataloge/abteilungen/' },
										// Ankreuzkompetenzen
										{ text: 'Betriebe', link: '/svws-client/apps/schule/kataloge/betriebe/' },
										//{ text: 'Beschäftigungsarten', link: '/svws-client/apps/schule/kataloge/beschaeftigungsarten/' },
										{ text: 'Einwilligungsarten', link: '/svws-client/apps/schule/kataloge/einwilligungsarten/' },
										{ text: 'Entlassgründe', link: '/svws-client/apps/schule/kataloge/entlassgruende/' },
										{ text: 'Erzieherarten', link: '/svws-client/apps/schule/kataloge/erzieherarten/' },
										{ text: 'Fächer', link: '/svws-client/apps/schule/kataloge/faecher/' },
										{ text: 'Fahrschülerarten', link: '/svws-client/apps/schule/kataloge/fahrschuelerarten/' },
										//{ text: 'Floskelgrupppen', link: '/svws-client/apps/schule/kataloge/floskelgruppen/' },
										//{ text: 'Floskeln (Platzhalter???)', link: '/svws-client/apps/schule/kataloge/floskeln/' },
										//{ text: 'Förderschwerpunkte', link: '/svws-client/apps/schule/kataloge/foerderschwerpunkte/' },
										//{ text: 'Haltestellen', link: '/svws-client/apps/schule/kataloge/haltestellen/' },
										//{ text: 'Jahrgänge', link: '/svws-client/apps/schule/kataloge/jahrgaenge/' },
										{ text: 'Kindergärten', link: '/svws-client/apps/schule/kataloge/kindergaerten/' },
										{ text: 'Konfessionen', link: '/svws-client/apps/schule/kataloge/konfessionen/' },
										//{ text: 'Leitungsfunktionen', link: '/svws-client/apps/schule/kataloge/leitungsfunktionen/' },
										{ text: 'Lernplattformen', link: '/svws-client/apps/schule/kataloge/lernplattformen/' },
										{ text: 'Orte', link: '/svws-client/apps/schule/kataloge/orte/' },
										{ text: 'Ortsteile', link: '/svws-client/apps/schule/kataloge/ortsteile/' },
										//{ text: 'Schulen', link: '/svws-client/apps/schule/kataloge/schulen/' },
										//{ text: 'Teilleistungsarten', link: '/svws-client/apps/schule/kataloge/teilleistungsarten/' },
										//{ text: 'Telefonarten', link: '/svws-client/apps/schule/kataloge/telefonarten/' },
										{ text: 'Vermerkarten', link: '/svws-client/apps/schule/kataloge/vermerkarten/' },
									] },
									{ text: 'Datenaustausch', link: '/svws-client/apps/schule/datenaustausch/', collapsed: true, items: [
										//{ text: 'ENM Notenmanager (Todo)' },
										{ text: 'LuPO Laufbahnplanung', link: '/svws-client/apps/schule/datenaustausch/lupo/' },
										{ text: 'Kurs 42', link: '/svws-client/apps/schule/datenaustausch/kurs42/' },
										{ text: 'Untis', link: '/svws-client/apps/schule/datenaustausch/untis/' },
									] },
								] },
								{ text: 'Schüler', link: '/svws-client/apps/schueler/', collapsed: true, items: [
									{ text: 'Individualdaten', link: '/svws-client/apps/schueler/individualdaten/' },
									{ text: 'Sonstiges', link: '/svws-client/apps/schueler/sonstiges/vermerke/', collapsed: true, items: [
										{ text: 'Vermerke', link: '/svws-client/apps/schueler/sonstiges/vermerke/' },
										{ text: 'Einwilligungen', link: '/svws-client/apps/schueler/sonstiges/einwilligungen/' },
										{ text: 'Lernplattformen', link: '/svws-client/apps/schueler/sonstiges/lernplattformen/' },
									] },
									{ text: 'Erziehungsberechtigte', link: '/svws-client/apps/schueler/erziehungsberechtigte/' },
									//{ text: 'Betriebe', link: '/svws-client/apps/schueler/ausbildungsbetriebe/' },
									//{ text: 'Schulbesuch', link: '/svws-client/apps/schueler/schulbesuch/' },
									{ text: 'Lernabschnitte', link: '/svws-client/apps/schueler/lernabschnitte/', collapsed: true, items: [
										{ text: 'Allgemein', link: '/svws-client/apps/schueler/lernabschnitte/allgemein/' },
										{ text: 'Leistungsdaten', link: '/svws-client/apps/schueler/lernabschnitte/leistungsdaten/' },
										// { text: 'Förderempfehlungen', link: '/svws-client/apps/schueler/lernabschnitte/foerderempfehlungen/' },
									] },
									//{ text: 'KAoA', link: '/svws-client/apps/schueler/kaoa/' },
									{ text: 'Sprachen', link: '/svws-client/apps/schueler/sprachen/' },
									{ text: 'Laufbahnplanung Sek II', link: '/svws-client/apps/schueler/laufbahnplanung/' },
									{ text: 'Stundenplan', link: '/svws-client/apps/schueler/stundenplan/' },
								] },
								{ text: 'Lehrkräfte', link: '/svws-client/apps/lehrer/', collapsed: true, items: [
									{ text: 'Individualdaten', link: '/svws-client/apps/lehrer/individualdaten/' },
									{ text: 'Personaldaten', link: '/svws-client/apps/lehrer/personaldaten/' },
									{ text: 'Stundenplan', link: '/svws-client/apps/lehrer/stundenplan/' },
									//{ text: 'Unterricht', link: '/svws-client/apps/lehrer/unterricht/' },
									//{ text: 'Einwilligungen', link: '/svws-client/apps/lehrer/einwilligungen/' },
									//{ text: 'Lernplattformen', link: '/svws-client/apps/lehrer/lernplattformen/' },
								] },
								{ text: 'Klassen', link: '/svws-client/apps/klassen/klasse/', collapsed: true, items: [
									{ text: 'Klasse', link: '/svws-client/apps/klassen/klasse/' },
									{ text: 'Stundenplan', link: '/svws-client/apps/klassen/stundenplan/' },
								] },
								{ text: 'Kurse', link: '/svws-client/apps/kurse/' },
								{ text: 'Noten', link: '/svws-client/apps/noten/', collapsed: true, items: [
									{ text: 'Noteneingabe konfigurieren', link: '/svws-client/apps/noten/administration' },
									{ text: 'Noteneingabe durchführen', link: '/svws-client/apps/noten/noteneingabe' },
								] },
								{ text: 'Oberstufe', link: '/svws-client/apps/gost/', collapsed: true, items: [
									{ text: 'Fächer', link: '/svws-client/apps/gost/faecher/' },
									{ text: 'Beratung', link: '/svws-client/apps/gost/beratung/' },
									{ text: 'Laufbahnplanung', link: '/svws-client/apps/gost/laufbahn/' },
									{ text: 'Fachwahlen', link: '/svws-client/apps/gost/fachwahlen/' },
									{ text: 'Kursplanung', link: '/svws-client/apps/gost/kursplanung/', collapsed: true, items: [
										{ text: 'Beispiele, Infos, Tipps', link: '/svws-client/apps/gost/kursplanung/beispiele_weiteres.md' },
									] },
									{ text: 'Klausurplanung', link: '/svws-client/apps/gost/klausurplanung/' },
								] },
								{ text: 'Statistik', link: '/svws-client/apps/statistik/' }, //, collapsed: true, items: [
								//	{ text: 'Verschlüsselung ', link: '/svws-client/apps/statistik/verschluesselung/' },
								//	{ text: 'Datenprüfung', link: '/svws-client/apps/statistik/datenpruefung/' },
								//	{ text: 'Dokumente', link: '/svws-client/apps/statistik/dokumente/' },
								//	{ text: 'Hilfe', link: '/svws-client/apps/statistik/hilfe/' },
								//] },
								{ text: 'Stundenplan', link: '/svws-client/apps/stundenplan/stundenplan_basisinformationen/', collapsed: true, items: [
									{ text: 'Grundlagen zum Stundenplan', link: '/svws-client/apps/stundenplan/stundenplan_basisinformationen/' },
									{ text: 'Stundenpläne erstellen/bearbeiten', link: '/svws-client/apps/stundenplan/stundenplan_anleitung/' },
									{ text: 'Allgemeine Vorlagen', link: '/svws-client/apps/stundenplan/allgemeine_vorlagen/', collapsed: true, items: [
										{ text: 'Aufsichtsbereiche', link: '/svws-client/apps/stundenplan/allgemeine_vorlagen/aufsichtsbereiche/' },
										{ text: 'Pausenzeiten', link: '/svws-client/apps/stundenplan/allgemeine_vorlagen/pausenzeiten/' },
										{ text: 'Räume', link: '/svws-client/apps/stundenplan/allgemeine_vorlagen/raeume/' },
										{ text: 'Zeitraster', link: '/svws-client/apps/stundenplan/allgemeine_vorlagen/zeitraster/' },
									] },
								] },
								{ text: 'Einstellungen', link: '/svws-client/apps/einstellungen/', collapsed: true, items: [
									{ text: 'Benutzer', link: '/svws-client/apps/einstellungen/benutzer/' },
									{ text: 'Benutzergruppen', link: '/svws-client/apps/einstellungen/benutzergruppen/' },
								] },
							] },
							{ text: 'Anleitungen', link: '/svws-client/anleitungen/', collapsed: false, items: [
								{ text: 'Allgemeine Anleitungen', link: '/svws-client/anleitungen/anleitungen_allgemein/', collapsed: true, items: [
									{ text: 'Anmeldung', link: '/svws-client/anleitungen/anleitungen_allgemein/anmeldung/' },
									{ text: 'Integrierte Gruppenprozesse', link: '/svws-client/dokumentationsartikel/gruppenprozesse/' },
									{ text: 'Schulbescheinigung drucken', link: '/svws-client/anleitungen/anleitungen_allgemein/drucken_schulbescheinigung/' },
									{ text: 'Mögliche Fehler im Datenbestand', link: '/svws-client/anleitungen/anleitungen_allgemein/fehlertypen.md' },
								] },
								{ text: 'Schulformspezifisch', link: '/svws-client/anleitungen/anleitungen_schulform/', collapsed: true, items: [
									{ text: 'Oberstufe', link: '/svws-client/anleitungen/anleitungen_schulform/anleitungen_gost/', collapsed: true, items: [
										{ text: 'WebLuPO (Schulintern)', link: '/svws-client/anleitungen/anleitungen_schulform/anleitungen_gost/weblupo/' },
									] },
									// { text: 'Grundschule', link: '/svws-client/anleitungen/anleitungen_schulform/anleitungen_gs/' },
								] },
								{ text: 'Zeugnisvorbereitung', link: '/svws-client/anleitungen/anleitungen_zeugnisse/' },
							] },
							{ text: 'Handbuch GOSt', link: '/svws-client/handbuch_gost/', collapsed: true, items: [
								{ text: 'Inhaltsübersicht', link: '/svws-client/handbuch_gost/uebersicht.md' },
								{ text: 'Allgemeine Vorbereitungen', link: '/svws-client/handbuch_gost/1_2_vorbereitungen_allgemein/', collapsed: true, items: [
									{ text: 'Konfiguration der Fächer', link: '/svws-client/handbuch_gost/1_2_vorbereitungen_allgemein/voreinstellungen_faecher.md' },
									{ text: 'Konfiguration der Jahrgänge', link: '/svws-client/handbuch_gost/1_2_vorbereitungen_allgemein/voreinstellungen_jahrgang.md' },
								] },
								{ text: 'Einen Abiturjahrgang planen', link: '/svws-client/handbuch_gost/3_vorbereitungen_jahrgang/' },
								{ text: 'Laufbahnplanung', link: '/svws-client/handbuch_gost/4_laufbahnplanung/', collapsed: true, items: [
									{ text: 'gKL planen', link: '/svws-client/handbuch_gost/4_laufbahnplanung/gKL.md' },
									{ text: 'Mit WebLuPO beraten', link: '/svws-client/handbuch_gost/4_laufbahnplanung/laufbahnplanung_mit_weblupo.md' },
							 	] },
								{ text: 'Blocken', link: '/svws-client/handbuch_gost/5_blocken/', collapsed: true, items: [
									{ text: '➜ Blockungsartikel SVWS-Client', link: '/svws-client/apps/gost/kursplanung/' },
									{ text: '➜ Beispiele zum Blocken', link: '/svws-client/apps/gost/kursplanung/beispiele_weiteres.md' },
							 	] },
								{ text: 'Listendruck für Noten/Konferenzen', link: '/svws-client/handbuch_gost/6_listendruck_reporting/', collapsed: true, items: [
									{ text: 'Listendruck über SchILD-NRW 3', link: '/svws-client/handbuch_gost/6_listendruck_reporting/s3_reporting.md' },
							 	] },
								{ text: 'Klausurplanung', link: '/svws-client/handbuch_gost/7_klausurplanung/', collapsed: true, items: [
									{ text: '➜ Klausurplanung SVWS-Client)', link: '/svws-client/apps/gost/klausurplanung/' },
									{ text: '➜ Klausurplanung SVWS-Client GkL)', link: '/svws-client/apps/gost/klausurplanung/gkL/' },
							 	] },
								{ text: 'Leistungsdaten verwalten', link: '/svws-client/handbuch_gost/8_leistungsdaten/', collapsed: true, items: [
									{ text: 'Leistungsdaten mit SchILD-NRW 3', link: '/svws-client/handbuch_gost/8_leistungsdaten/schild3.md' },
									{ text: 'Weitere Zeugnisdaten', link: '/svws-client/handbuch_gost/8_leistungsdaten/bemerkungen_projektkurs.md' },
									{ text: '[Teilleistungen]', link: '/svws-client/handbuch_gost/8_leistungsdaten/teilleistungen.md' },
									{ text: 'FHR prüfen und berechnen', link: '/svws-client/handbuch_gost/8_leistungsdaten/fhr_q-phase.md' },
									{ text: 'Übersichten drucken', link: '/svws-client/handbuch_gost/8_leistungsdaten/leistungsübersichten.md' },
							 	] },
								{ text: 'Zeugnisdruck', link: '/svws-client/handbuch_gost/9_zeugnisdruck/'},
								{ text: 'Das Abitur', link: '/svws-client/handbuch_gost/10_abitur/' },
								{ text: 'Nachbereitung', link: '/svws-client/handbuch_gost/11_nachbereitung/' },
							] },

							//{ text: 'Weiteres', link: '/svws-client/weiteres/', collapsed: false, items: [
							//	{ text: 'Adressbücher', link: '/svws-client/kommunikationsschnittstelle/adressbuecher/' },
							//	{ text: 'Kalender', link: '/svws-client/kommunikationsschnittstelle/kalender/' },
							//] },
						],
					},
				],
			}, //sidebar
		}, //themeConfig
	
    }; // returned configuraton object
}); //defineConfig callback
