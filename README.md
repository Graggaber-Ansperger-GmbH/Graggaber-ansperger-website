# Website Graggaber & Ansperger

Website der **Graggaber & Ansperger GmbH**, des **Lungauer Baumaschinenverleihs** und des **Lungauer Getränkeservice** unter **www.graggaber-ansperger.at**.

- Gebaut mit [Astro](https://astro.build): jede Seite und jede Mietmaschine ist eine eigene HTML-Seite.
- Gehostet auf **Netlify**, der Quellcode liegt auf **GitHub**.
- Der Mietkatalog wird im **CMS unter `/admin`** gepflegt (Decap CMS, Anmeldung über DecapBridge).
- Die Anfrageformulare laufen über **Netlify Forms**.

---

## Überblick: Wie alles zusammenhängt

*Stand der Preise: Dezember 2026, von den Seiten von Netlify und DecapBridge.*

```
  Mitarbeiter
        │  ändert z. B. Maschinenstatus
        ▼
  ┌──────────────┐   Anmeldung    ┌──────────────┐
  │  CMS         │◄──────────────►│ DecapBridge  │  (Wer darf ins CMS?)
  │  …/admin     │                └──────────────┘
  └──────┬───────┘
         │ speichert die Änderung als Datei
         ▼
  ┌──────────────┐
  │   GitHub     │  (Ablage aller Dateien der Website, mit Verlauf)
  └──────┬───────┘
         │ meldet „neue Version da“
         ▼
  ┌──────────────┐   baut die Seite neu (1–2 Min.)
  │   Netlify    │──► Website online + Formulare → E-Mail
  └──────────────┘
         ▲
  Domain graggaber-ansperger.at zeigt hierher
```

| Baustein | Was er macht | Wo |
|---|---|---|
| **GitHub** | Der „Aktenschrank“: alle Dateien der Website (Texte, Bilder, Maschinendaten). Jede Änderung wird mit Datum und Person gespeichert, man kann also immer zurück. | github.com → Graggaber-Ansperger-GmbH |
| **Netlify** | Der „Drucker“: Sobald sich in GitHub etwas ändert, baut Netlify die Website neu und stellt sie online. Nimmt auch die Formular-Anfragen entgegen und schickt sie per E-Mail weiter. | app.netlify.com |
| **CMS** (Decap) | Die Eingabemaske für Nicht-Techniker. Schreibt Änderungen direkt in GitHub. | `/admin` auf der Website |
| **DecapBridge** | Der Türsteher: regelt, wer sich im CMS anmelden darf (Google, Microsoft oder E-Mail + Passwort). | decapbridge.com |

**Ablauf einer Änderung:** Ein Mitarbeiter setzt im CMS einen Bagger auf „Vermietet“ und klickt auf **Veröffentlichen**. Das CMS speichert die Änderung in GitHub. Netlify bemerkt das und baut die Website neu. Nach 1–2 Minuten ist die Änderung online.

### Wo ändere ich was?

| Ich will … | Wo |
|---|---|
| Status, Preise, technische Daten oder Bild einer Maschine ändern, eine Maschine hinzufügen oder löschen | **CMS → Mietkatalog** |
| WhatsApp-Nummer, Referenzliste oder Stellenangebote ändern | **CMS → Einstellungen** |
| Mitarbeiter ins CMS einladen oder entfernen | **DecapBridge → Manage collaborators** |
| Empfänger der Formular-Mails ändern | **Netlify → Forms → Notifications** |
| Eingegangene Anfragen ansehen | **Netlify → Forms** (zusätzlich zur E-Mail) |
| Fließtexte, Fotos der Seiten, Telefonnummern im Seitenkopf, neue Seiten, Design | **Nicht im CMS.** Das ist Code und braucht einen Webentwickler. Die Änderung landet über GitHub automatisch auf der Website. |
| Domain umstellen | Netlify → Domains, plus beim Domain-Anbieter (siehe Abschnitt 4.3) |

Das CMS deckt bewusst nur den Mietkatalog und die Einstellungen ab. So kann im Alltag niemand versehentlich das Layout kaputt machen.

### Was kostet was?

| Dienst | Kosten | Wann es Geld kostet |
|---|---|---|
| **GitHub** | gratis | Bleibt gratis, weil das Repository öffentlich ist. Es enthält keine Passwörter. |
| **Decap CMS** | gratis | Open Source, nie. |
| **DecapBridge** | gratis | Bis 3 Websites und 10 Personen pro Website. Für mehr gibt es „Professional“ um 9 $/Monat. |
| **Netlify** | gratis | Siehe unten. Der nächste Tarif „Personal“ kostet 9 $/Monat. |
| **Domain** | wie bisher | Läuft weiter beim bisherigen Anbieter, ebenso die E-Mail-Postfächer. |
| **Google Search Console** | gratis | – |

**Achtung bei Netlify:** Der Gratis-Tarif hat **300 Credits pro Monat**, und das ist eine **harte Grenze**.
- Jede Veröffentlichung kostet **15 Credits**, egal ob durch „Veröffentlichen“ im CMS oder durch eine Code-Änderung.
- Besucher-Datenverkehr kostet 20 Credits pro GB.
- Formular-Anfragen kosten nichts.

Damit bleiben realistisch nur **etwa 15 Veröffentlichungen pro Monat**. Sind die Credits aufgebraucht, **stoppt Netlify die Website bis zum Monatsende**.

**Empfehlung:**
- Bis zum Go-live reicht der Gratis-Tarif.
- Sobald Mitarbeiter regelmäßig Maschinen umstellen, auf **Netlify Personal** wechseln: 9 $/Monat, 1.000 Credits, also rund 60 Veröffentlichungen. Credits lassen sich dort nachkaufen (500 für 5 $).
- Den Verbrauch zeigt Netlify unter **Team → Billing → Usage**.
- **Tipp für Mitarbeiter:** Mehrere Maschinen auf einmal ändern und erst dann veröffentlichen.

### Regelmäßig zu tun

- **Jährlich, spätestens am 11.12.2027:** den GitHub-Schlüssel für DecapBridge erneuern (siehe Abschnitt 4.4). Ohne ihn kann im CMS niemand speichern.
- **Gelegentlich:** die Netlify-Credits unter **Usage** anschauen.
- **Sonst nichts:** Es gibt keinen Server, der gewartet oder aktualisiert werden muss.

---

## 1. Inhalte pflegen (für Mitarbeiter)

### Maschinenstatus ändern

1. **https://www.graggaber-ansperger.at/admin/** öffnen, auf **Login** klicken und anmelden: mit Google, Microsoft oder E-Mail + Passwort, je nachdem, was bei der Einladung gewählt wurde.
2. Links **Mietkatalog** wählen. Über **Filtern nach** sehen Sie z. B. nur die vermieteten Geräte, über **Gruppieren nach** die Geräte nach Kategorie.
3. Die Maschine anklicken.
4. Bei **Status** eines wählen:
   - **Verfügbar**: grünes Schild „Verfügbar“.
   - **Auf Anfrage**: Standard.
   - **Vermietet**: zusätzlich **Vermietet bis** ausfüllen. Nach diesem Datum zeigt die Website von selbst wieder „Auf Anfrage“.
5. Oben auf **Veröffentlichen → Jetzt veröffentlichen** klicken.
6. Nach **1–2 Minuten** ist die Änderung auf der Website.

### Weitere Änderungen im CMS

| Was | Wo |
|---|---|
| Preise (Tag/Woche/Monat), technische Daten, Bild | Mietkatalog → Maschine |
| Neue Maschine | Mietkatalog → **+ Maschine**. Aus dem Namen entsteht die Adresse, z. B. `/baumaschinen-mieten/minibagger-tb-108/`. |
| Maschine auf der Startseite zeigen | Häkchen **„Beliebtes Gerät“** |
| Reihenfolge im Katalog | Feld **Reihenfolge**: kleinere Zahl steht weiter vorne |
| WhatsApp-Nummer, Referenzliste, Stellenangebote | **Einstellungen → Allgemein, Referenzen & Jobs** |

> **Tipp:** Benennen Sie eine bestehende Maschine nicht um, nur weil ein Tippfehler drin ist. Die Adresse der Seite bleibt dabei gleich, Google kennt sie schon. Für ein neues Modell legen Sie lieber eine neue Maschine an.

Texte auf den übrigen Seiten (Leistungen, Eventpakete, Impressum usw.) stehen im Code unter `src/pages/` bzw. `src/data/`.

---

## 2. Projektstruktur

```
src/
  content/maschinen/   eine JSON-Datei pro Mietmaschine (vom CMS gepflegt)
  data/                Kategorien, Leistungen, Referenzen, Marken, Einstellungen
  assets/img/          Fotos, Logos, Markenlogos (werden automatisch als WebP optimiert)
  assets/maschinen/    Maschinenbilder (Uploads aus dem CMS landen hier)
  pages/               eine Datei pro Seite; [slug].astro erzeugt die Maschinenseiten
  layouts/Layout.astro Kopf, Navigation, Fuß, SEO-Metadaten, Schema.org
  scripts/main.ts      Interaktion: Menüs, Filter, Formulare, Cookie-Hinweis, Karte
  styles/site.css      Design aus dem Entwurf (unverändert)
  styles/additions.css kleine Ergänzungen dazu
public/admin/          CMS (index.html + config.yml)
netlify.toml           Build, 301-Weiterleitungen, Header
```

## 3. Lokal arbeiten

Voraussetzung: Node.js 22.23 oder neuer (empfohlen 24, siehe `.nvmrc`).

```bash
npm install
```

```bash
npm run dev
```

Die Website läuft dann auf http://localhost:4321.

- `npm run build` baut die fertige Website nach `dist/`.
- `npm run preview` zeigt den Build an.
- `npm run check` prüft die Typen.
- **CMS lokal testen, ohne Anmeldung:** in einem zweiten Terminal `npm run cms` starten, dann http://localhost:4321/admin/ öffnen. Änderungen landen direkt in den lokalen Dateien.

---

## 4. Einmalige Einrichtung

### 4.1 GitHub

1. Eine **GitHub-Organisation auf die Firma** anlegen, nicht auf ein Privatkonto, z. B. `graggaber-ansperger`.
2. Darin das Repository `graggaber-ansperger-website` (privat) anlegen und den Code pushen:
   ```bash
   git remote add origin https://github.com/Graggaber-Ansperger-GmbH/Graggaber-ansperger-website.git
   ```
   ```bash
   git push -u origin main
   ```

### 4.2 Netlify

1. Auf netlify.com **Add new site → Import an existing project → GitHub** wählen und das Repository auswählen. Build-Befehl und Ordner kommen aus `netlify.toml`.
2. **Formulare aktivieren** *(erledigt am 11.12.2026)*: **Forms → Turn on form detection**, danach einmal neu deployen. Das geht über den letzten Deploy, dort **⋯ → Retry with latest branch commit** wählen.
3. **E-Mail-Benachrichtigungen** *(eingerichtet am 11.12.2026)*: unter **Forms → Notifications → Add a notification**, pro Formular eine:

   | Formular | Empfänger |
   |---|---|
   | `erdbau-anfrage` | vorerst private Adresse des Website-Betreuers, später office@graggaber-ansperger.at |
   | `kontakt` | vorerst private Adresse des Website-Betreuers, später office@graggaber-ansperger.at |
   | `mietanfrage` | vorerst private Adresse des Website-Betreuers, später info@lungauer-baumaschinenverleih.at |
   | `getraenke-anfrage` | vorerst private Adresse des Website-Betreuers, später office@luges.at |

   **Empfänger ändern:** Bei der Benachrichtigung auf **⋯ → Edit** klicken, die neue Adresse eintragen und speichern.

   **Wichtig:** Netlify schickt an jede Empfängeradresse eine Bestätigungs-E-Mail. Erst wenn dort auf den Link geklickt wurde, kommen die Anfragen an. Bis dahin steht in Netlify „Waiting for … to confirm“. Anfragen gehen trotzdem nie verloren, sie stehen immer auch unter **Forms → Submissions**.

   Den Betreff setzt die Website selbst, z. B. „Mietanfrage – Minibagger TB 108“. Das Betreff-Feld in Netlify bleibt deshalb leer.
4. **Spam:** Netlify filtert automatisch, zusätzlich hat jedes Formular ein unsichtbares Prüffeld. Verdächtige Einsendungen stehen unter **Forms → Spam**.
5. **Mengen:** Wie viele Einsendungen frei sind, hängt vom Netlify-Tarif ab. Das steht unter **Forms → Usage**.

### 4.3 Domains

1. **Domain management → Add a domain:** `www.graggaber-ansperger.at` als **Primary domain** eintragen. `graggaber-ansperger.at` leitet Netlify dann automatisch weiter.
2. Zusätzlich als **Domain alias** eintragen: `lungauer-baumaschinenverleih.at`, `www.lungauer-baumaschinenverleih.at`, `luges.at`, `www.luges.at`.
3. Beim Domain-Anbieter die DNS-Einträge setzen, die Netlify anzeigt. Netlify stellt das HTTPS-Zertifikat danach automatisch aus.
4. Die Weiterleitungen der Zusatzdomains stehen schon in `netlify.toml`:
   - lungauer-baumaschinenverleih.at → `/baumaschinen-mieten/`
   - luges.at → `/getraenke-events/`

> **E-Mail nicht kaputtmachen:** Beim Umstellen der DNS-Einträge nur die Einträge für die Website ändern (A/ALIAS bzw. CNAME für `@` und `www`). Die **MX-Einträge** für die E-Mail-Postfächer bleiben unverändert.

### 4.4 CMS-Anmeldung (DecapBridge) *(eingerichtet am 11.12.2026)*

- **DecapBridge-Konto:** beim Website-Betreuer. Dort unter **My Sites → Graggaber-Ansperger-GmbH/Graggaber-ansperger-website**.
- **Mitarbeiter einladen:** In der Seite auf **Manage collaborators** klicken, die E-Mail-Adresse eintragen und senden. Die Person bekommt eine Einladung und wählt selbst, ob sie sich mit Google, Microsoft oder einem eigenen Passwort anmeldet. Der Gratis-Tarif erlaubt 10 Mitarbeiter pro Website.
- **CMS-Adresse:** Vorerst trägt DecapBridge unter **Settings → Your Decap CMS login URL** die Netlify-Testadresse (`…netlify.app/admin/index.html`). **Nach der Domain-Umstellung** dort auf `https://www.graggaber-ansperger.at/admin/index.html` ändern.
- **GitHub-Schlüssel läuft am 11.12.2027 ab.** Davor auf GitHub unter **Settings → Developer settings → Personal access tokens → Fine-grained tokens** einen neuen erzeugen: nur für dieses Repository, Rechte **Contents** und **Pull requests** jeweils *Read and write*. Ihn dann in DecapBridge unter **Settings → Github access token** eintragen. Ohne gültigen Schlüssel kann im CMS niemand speichern.
- In `public/admin/config.yml` ist die DecapBridge-Site-ID im `backend:`-Block bereits eingetragen.

---

## 5. Weiterleitungen von der alten Website

Alle 14 Adressen der bisherigen graggaber-ansperger.at (aus der alten Sitemap) leiten mit **301** auf die passende neue Seite weiter. So bleiben Google-Rankings und Lesezeichen erhalten.

| Alt | Neu |
|---|---|
| `/graggaber-ansperger` | `/erdbau/` |
| `/unser-geraetepark` | `/erdbau/#geraetepark` |
| `/stellenangebote` | `/erdbau/#jobs` |
| `/lungauer-baumaschinen-verleih` | `/baumaschinen-mieten/` |
| `/unser-mietpark` | `/baumaschinen-mieten/#katalog` |
| `/mietbedingungen` | `/baumaschinen-mieten/mietbedingungen/` |
| `/lungauer-getränkeservice` | `/getraenke-events/` |
| `/sortiment` | `/getraenke-events/#sortiment` |
| `/unsere-mitarbeiter` | `/ueber-uns/` |
| `/broschüre` | `/` |
| `/kontakt`, `/impressum`, `/datenschutz` | dieselbe Seite mit `/` am Ende (macht Netlify automatisch) |

**Nach dem Go-live prüfen**, jede Zeile muss `301` und die neue Adresse zeigen:

```bash
for p in graggaber-ansperger unser-geraetepark stellenangebote lungauer-baumaschinen-verleih unser-mietpark mietbedingungen lungauer-getr%C3%A4nkeservice sortiment unsere-mitarbeiter brosch%C3%BCre kontakt impressum datenschutz; do curl -s -o /dev/null -w "/$p → %{http_code} %{redirect_url}\n" "https://www.graggaber-ansperger.at/$p"; done
```

---

## 6. Google Search Console & Sitemap

Die Sitemap entsteht bei jedem Build automatisch unter **https://www.graggaber-ansperger.at/sitemap-index.xml**. Sie enthält alle Seiten und alle Maschinen, ohne `/admin` und die Danke-Seite. In der `robots.txt` ist sie ebenfalls eingetragen.

**Einmalig nach dem Go-live:**

1. https://search.google.com/search-console öffnen und mit dem Google-Konto der Firma anmelden.
2. **Property hinzufügen → Domain** wählen und `graggaber-ansperger.at` eingeben. Das deckt www und alle Unterseiten ab.
3. Den angezeigten **TXT-Eintrag** beim Domain-Anbieter im DNS hinzufügen und auf **Bestätigen** klicken. Das kann bis zu einer Stunde dauern.
4. Links **Sitemaps** wählen, `sitemap-index.xml` eintragen und **Senden** klicken.
5. Falls die alte Website schon eine Property hatte: Die alte `sitemap.xml` dort **nicht** löschen. Google lernt über sie die 301-Weiterleitungen schneller kennen. Nach etwa 3 Monaten kann sie entfernt werden.
6. Mit **URL-Prüfung** die Startseite und 2–3 Maschinenseiten testen und **Indexierung beantragen** klicken.
7. In den nächsten Wochen unter **Seiten** prüfen, ob die neuen Adressen indexiert werden. Mit dem Test für **Rich-Suchergebnisse** (search.google.com/test/rich-results) lässt sich prüfen, ob Google die strukturierten Daten erkennt: Firma, Produkte, Brotkrumen und FAQ.

**Zusatzdomains:** lungauer-baumaschinenverleih.at und luges.at brauchen keine eigene Sitemap, sie leiten nur weiter. Gab es für sie Properties in der Search Console, dort unter **Einstellungen → Adressänderung** auf www.graggaber-ansperger.at umziehen.

---

## 7. Vor dem Go-live: offene Platzhalter

Gelb markierte Platzhalter (`[…]`) sind auf der Website absichtlich noch sichtbar. Sie müssen vor dem Go-live gefüllt werden:

| Platzhalter | Wo ändern |
|---|---|
| `[WHATSAPP-NUMMER]` | CMS → Einstellungen |
| `[STELLENBEZEICHNUNG]`, `[ARBEITSZEIT]`, `[ANFORDERUNGEN]`, `[GEHALT]` | CMS → Einstellungen → Stellenangebote |
| `[Teamfoto ergänzen]` | `src/pages/erdbau.astro` |
| `[ANTWORT bestätigen]` („Kann ich als Privatperson mieten?“) | `src/pages/baumaschinen-mieten/index.astro` |
| `[Mietdauer prüfen]` (4 Geräte mit nur einem Preis) | CMS → Maschine → Wochen-/Monatspreis ergänzen |
| `[FOTO]` (6 Geräte ohne Bild) | CMS → Maschine → Bild |
| `[PAKETINHALT]` (Eventpakete) | `src/pages/getraenke-events.astro` |
| `[FIRMENGESCHICHTE …]` | `src/pages/ueber-uns.astro` |
| `[NAME]` Geschäftsführung, Aufsichtsbehörde, Bildnachweise `[prüfen]` | `src/pages/impressum.astro` |
| `[Datenschutztexte rechtlich prüfen lassen]` | `src/pages/datenschutz.astro` |

Mit diesem Befehl lassen sich alle restlichen Platzhalter finden:

```bash
grep -rnoE '\[[A-ZÄÖÜ][^]]*\]' src
```
