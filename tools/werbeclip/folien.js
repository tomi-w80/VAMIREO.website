const { chromium } = require('playwright');
const fs = require('fs');
// Rendert die Folien des Werbeclips als PNG (1920 × 1080) nach tools/werbeclip/frames/.
// Aufruf aus dem Repository-Wurzelverzeichnis:  node tools/werbeclip/folien.js
// Danach:  python3 tools/werbeclip/video.py
// Bilder und Logos kommen aus site/img/ (vorher ggf. tools/neutralisieren.py ausführen).
// Texte nur aus docs/steckbrief.md – nichts behaupten, was VAMIREO nicht kann.
const path = require('path');
const D = __dirname;
const SITE = path.resolve(D, '../../site') + '/';
const css = `
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;font-family:Inter,system-ui,sans-serif;color:#1a1f26;
 background:radial-gradient(1400px 800px at 85% -10%, rgba(0,105,180,.16), transparent 70%),#f3f6fa}
.dunkel{background:linear-gradient(140deg,#0069b4,#004f88);color:#fff}
.mitte{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;text-align:center;padding:0 160px}
h1{font-size:92px;line-height:1.1;color:#004f88;letter-spacing:-.01em}
.dunkel h1{color:#fff}
p.sub{font-size:44px;color:#4a5562;margin-top:36px;line-height:1.35}
.dunkel p.sub{color:rgba(255,255,255,.9)}
.logo{width:820px;background:#fff;border-radius:28px;padding:30px 50px;box-sizing:content-box;box-shadow:0 10px 40px rgba(16,32,56,.12)}
.bild{display:grid;grid-template-columns:600px 1fr;gap:70px;align-items:center;height:100%;padding:0 110px}
.bild h2{font-size:64px;line-height:1.12;color:#004f88}
.bild h2 span{color:var(--a)}
.bild p{font-size:36px;line-height:1.4;color:#4a5562;margin-top:28px}
.modul{display:inline-block;font-size:28px;font-weight:700;color:#fff;background:var(--m);padding:8px 22px;border-radius:10px;margin-bottom:28px}
.screen{border-radius:22px;overflow:hidden;box-shadow:0 10px 50px rgba(16,32,56,.22);border:1px solid #d5dde7;background:#fff}
.screen img{display:block;width:100%}
.kopfz{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-bottom:28px}
.kopfz .modul{margin:0}
.stand{display:inline-block;font-size:26px;font-weight:700;padding:8px 20px;border-radius:999px;background:#fff6e0;color:#5c3a00;border:2px solid #f0d28c}
.stand.ok{background:#e8f6ee;color:#135634;border-color:#9fd5b5}
.familie{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:24px;margin-top:70px;width:100%}
.fk{border-radius:24px;padding:36px 24px;color:#fff;text-align:left;background:var(--m)}
.fk h3{font-size:33px}.fk h3 span{display:block}.fk h3 span{color:var(--k)}
.fk p{font-size:26px;margin-top:16px;line-height:1.35;color:rgba(255,255,255,.9)}
.fk .v{font-size:26px;color:var(--k);margin-top:12px}
.demo{position:absolute;right:40px;bottom:28px;font-size:22px;color:#4a5562}
.werte{display:grid;grid-template-columns:repeat(7,1fr);gap:22px;margin-top:60px;width:100%}
.w{background:#fff;border-radius:20px;padding:30px 12px;box-shadow:0 6px 24px rgba(16,32,56,.1)}
.w b{display:grid;place-items:center;width:110px;height:110px;margin:0 auto 18px;border-radius:18px;font-size:64px;color:#fff;background:linear-gradient(160deg,#1a8ad6,#004f88)}
.w span{font-size:27px;font-weight:700;color:#004f88}
.punkte{display:grid;grid-template-columns:repeat(3,1fr);gap:36px;margin-top:70px;width:100%}
.pk{background:#fff;border-radius:22px;padding:44px 30px;box-shadow:0 6px 24px rgba(16,32,56,.1);text-align:left}
.pk h3{font-size:44px;color:#004f88}
.pk p{font-size:30px;color:#4a5562;margin-top:14px;line-height:1.35}
.badge{display:inline-block;font-size:34px;font-weight:700;color:#5c3a00;background:#fff6e0;border:2px solid #f0d28c;border-radius:999px;padding:12px 34px;margin-bottom:40px}
.mail{display:inline-block;margin-top:50px;font-size:52px;font-weight:700;background:#fff;color:#004f88;padding:22px 50px;border-radius:18px}
`;
const doku = '--m:#0d3d30;--a:#0b8a66;--k:#3fd6a8', erp = '--m:#0a4047;--a:#0a8a85;--k:#5ee6e0',
  rec = '--m:#124249;--a:#0f7f7a;--k:#5ee5df', hr = '--m:#3b2455;--a:#6b3a96;--k:#f0c2ff', ver = '--m:#3a1d5c;--a:#0f7f7a;--k:#6fe0dc', bank = '--m:#002b66;--a:#0069b4;--k:#4fe3da', sys = '--m:#0c2c52;--a:#0069b4';
const OK = '<span class="stand ok">1.0.0 · für den Echtbetrieb freigegeben</span>';
const OKERP = '<span class="stand ok">1.0.0 · freigegeben ab 01.01.2027</span>';
const ENTW = v => `<span class="stand">${v} · in Entwicklung</span>`;
const bild = (st, modul, titel, text, img, stand = '') => `<div class="bild" style="${st}">
 <div><div class="kopfz">${modul ? `<span class="modul">${modul}</span>` : ''}${stand}</div><h2>${titel}</h2><p>${text}</p></div>
 <div class="screen"><img src="img/screens/1600/${img}.webp"></div></div><div class="demo">Demodaten</div>`;
const fk = (st, n, t, v) => `<div class="fk" style="${st}"><h3>VAMIREO<span>.${n}</span></h3><div class="v">Version ${v}</div><p>${t}</p></div>`;
// Texte nur aus docs/steckbrief.md (Stand 26.12.2026)
const szenen = [
 ['', `<div class="mitte"><img class="logo" src="img/logos/vamireo.webp"><p class="sub">Selbst gehostete Softwarefamilie</p></div>`],
 ['', `<div class="mitte"><h1 style="font-size:80px">Sechs Anwendungen, eine Familie</h1><div class="familie">
   ${fk(doku,'doku','Betreuung und Dokumentation','1.0.0')}${fk(erp,'erp','Warenwirtschaft und Produktion','1.0.0')}
   ${fk(rec,'recruiting','Bewerber&shy;management','0.5.7')}${fk(hr,'hr','Arbeits&shy;medizinische Vorsorge','0.6.4')}${fk(ver,'verein','Vereins&shy;verwaltung','0.5.4')}${fk(bank,'banking','Finanzen für den Haushalt','0.1.0')}</div>
   <p class="sub" style="font-size:36px;margin-top:56px">Jede für sich installierbar – gleich in Aussehen und Bedienung.</p></div>`],
 ['', bild(doku,'VAMIREO.doku','Betreuung und <span>Dokumentation</span>','Termine, offene Entwürfe und Geburtstage auf einen Blick.','doku-uebersicht',OK)],
 ['', bild(doku,'VAMIREO.doku','Klientenakte und <span>Dokumentation</span>','Diktieren mit Spracherkennung auf dem eigenen Server, Schnelldokumentation auch ohne Verbindung.','doku-dokumentation-neu',OK)],
 ['', bild(erp,'VAMIREO.erp','Warenwirtschaft und <span>Produktion</span>','Lager, Einkauf, Aufträge, Lieferscheine und E-Rechnung – mit lückenlosen Chargen.','erp-uebersicht',OKERP)],
 ['', bild(erp,'VAMIREO.erp','<span>Lohnfertigung</span> für Kunden','Beigestellte Teile, Kundenartikelnummern und Sammellieferschein über alle offenen Aufträge.','erp-sammellieferschein',OKERP)],
 ['', bild(erp,'VAMIREO.erp','Rechnung bis zur <span>Fibu</span>','E-Rechnung mit Lohnanteil, Begleitpapiere und Export als DATEV-Buchungsstapel.','erp-fibu-export',OKERP)],
 ['', bild(rec,'VAMIREO.recruiting','Bewerbungen <span>gemeinsam</span> bearbeiten','Von der Stelle über Gespräche bis zur Zusage – mit klaren Zuständigkeiten und Fristen.','recruiting-tafel',ENTW('0.5.7'))],
 ['', bild(rec,'VAMIREO.recruiting','Datenschutz <span>eingebaut</span>','Löschkonzept, Rechte der Betroffenen. Entscheidungen treffen Menschen, keine KI.','recruiting-datenschutz',ENTW('0.5.7'))],
 ['', bild(hr,'VAMIREO.hr','Arbeitsmedizinische <span>Vorsorge</span>','Fristen, Erinnerungen, Termine und Schreiben – ohne Diagnosen oder Befunde.','hr-uebersicht',ENTW('0.6.4'))],
 ['', bild(hr,'VAMIREO.hr','Fristen mit <span>Rechenweg</span>','Berechnung nach AMR 2.1 mit Quelle; fehlt eine Angabe, entsteht ein Klärfall.','hr-fristberechnung',ENTW('0.6.4'))],
 ['', bild(ver,'VAMIREO.verein','Mitglieder und <span>Beiträge</span>','Beiträge und Rechnungen, Vereinskonten, Buchhaltung mit Belegen und Förderprojekte.','verein-mitglied-beitraege',ENTW('0.5.4'))],
 ['', bild(ver,'VAMIREO.verein','Rechnung mit <span>GiroCode</span>','Lückenlose Nummern, PDF auf dem Briefpapier des Vereins, Versand per E-Mail oder Post.','verein-rechnung-pdf',ENTW('0.5.4'))],
 ['', bild(bank,'VAMIREO.banking','Alle Konten an <span>einer Stelle</span>','Girokonto, Kreditkarte, Sparbuch und Haushaltskasse mit Gesamtsaldo.','banking-uebersicht',ENTW('0.1.0'))],
 ['', bild(bank,'VAMIREO.banking','Freigaben <span>je Person</span>','Eltern sehen alle Konten, Kinder nur die für sie freigegebenen.','banking-freigaben',ENTW('0.1.0'))],
 ['', bild(sys,'VAMIREO.sys','Ein gemeinsamer <span>Rahmen</span>','Gleiche Oberfläche, Windows-Anmeldung, Zwei-Faktor für die Administration, Handbuch in jeder Anwendung.','rahmen-anmeldung-windows')],
 ['', `<div class="mitte"><h1 style="font-size:76px">Was bedeutet VAMIREO?</h1><div class="werte">${[['V','Verantwortung'],['A','Assistenz'],['M','Miteinander'],['I','Inklusion'],['R','Ressourcen'],['E','Entwicklung'],['O','Orientierung']].map(([b,w])=>`<div class="w"><b>${b}</b><span>${w}</span></div>`).join('')}</div></div>`],
 ['', `<div class="mitte"><h1 style="font-size:76px">Ihre Daten bleiben im Haus</h1><div class="punkte">
   <div class="pk"><h3>Selbst gehostet</h3><p>Jede Anwendung auf dem eigenen Server.</p></div>
   <div class="pk"><h3>Keine Telemetrie</h3><p>Externe Dienste nur, wenn Sie sie einschalten.</p></div>
   <div class="pk"><h3>Offener Quellcode</h3><p>Auf GitHub, GNU GPL v3 oder später.</p></div></div></div>`],
 ['', `<div class="mitte"><span class="badge" style="background:#e8f6ee;color:#135634;border-color:#9fd5b5">VAMIREO.doku und VAMIREO.erp 1.0.0 · für den Echtbetrieb freigegeben</span><h1 style="font-size:66px">recruiting, hr, verein und banking folgen nach ihrer Abnahme</h1><p class="sub">Bis dahin sind sie nicht für echte Daten freigegeben<br>und werden nur mit Testdaten erprobt.</p></div>`],
 ['dunkel', `<div class="mitte"><img class="logo" style="width:700px" src="img/logos/vamireo.webp"><h1 style="font-size:80px;margin-top:60px">www.vamireo.de</h1><span class="mail">kontakt@vamireo.de</span></div>`],
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  for (let i = 0; i < szenen.length; i++) {
    const [cls, html] = szenen[i];
    fs.mkdirSync(`${D}/frames`, { recursive: true });
    fs.writeFileSync(`${D}/frames/folie.html`, `<!doctype html><html lang="de"><meta charset="utf-8"><base href="file://${SITE}"><style>${css}</style><body class="${cls}">${html}</body></html>`);
    await p.goto('file://' + D + '/frames/folie.html'); await p.waitForTimeout(150);
    await p.screenshot({ path: `${D}/frames/s${String(i).padStart(2,'0')}.png` });
  }
  await b.close(); console.log(szenen.length, 'Szenen');
})();
