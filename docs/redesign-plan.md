# Redesignplan webamo.be

Dit is fase 1. Alleen analyse en plan. Er is nog geen sitecode gewijzigd.

Jij keurt dit plan goed voordat we bouwen. De huisstijl blijft: logo, Inter, zwart `#0A0A0A`, blauw `#2563EB`, grijs `#F5F5F5` en de huidige knoppen.

De ranking op "website laten maken Brugge" blijft het anker. Nieuwe focus: lokale zaken die meer klanten willen en online willen verkopen. Webshops worden een hoofdlijn. Vakmannen blijven klant, op een eigen pagina `/vakmannen`.

---

## 1. Wat er nu staat

### Pagina's

De site is Next.js. Elke canonical in de code wijst naar `https://webamo.be` (zonder www). De layout voegt `| Webamo` toe aan titels van subpagina's. De homepage-titel krijgt die toevoeging niet.

| URL | Title (live) | Meta description (kort) | H1 | Schema |
| --- | --- | --- | --- | --- |
| `/` | Website laten maken Brugge & West-Vlaanderen | Website laten maken in Brugge, Oostkamp en West-Vlaanderen? … | Minder rompslomp. Meer klanten. | WebPage + globale LocalBusiness |
| `/diensten` | Diensten \| Webamo | Website, webshop en automatisatie … | Alles wat je nodig hebt om online te groeien | Service |
| `/cases` | Cases \| Webamo | Echte resultaten … | Echte resultaten voor echte bedrijven | geen |
| `/cases/van-waes-schilderwerken` | Case: Van Waes Schilderwerken \| Webamo | Schildersbedrijf uit Oostende … | de quote "Vakmanschap dat blijft." | BreadcrumbList |
| `/cases/rb-schilderwerken` | Case: RB Schilderwerken \| Webamo | Schildersbedrijf uit Torhout … | de quote | BreadcrumbList |
| `/cases/dakralux` | Case: Dakralux \| Webamo | Dakdekker in West-Vlaanderen … | de quote | BreadcrumbList |
| `/cases/kh-reflexologie` | Case: KH Reflexologie \| Webamo | Praktijk in Sint-Andries … | de quote | BreadcrumbList |
| `/tarieven` | Tarieven \| Webamo | Website vanaf €695, automatisatie vanaf €495+ | Transparante prijzen. Geen verrassingen. | FAQPage |
| `/contact` | Contact \| Webamo | Contact voor websites en automatisatie … | Plan een gratis gesprek | ContactPage |
| `/webdesign-brugge` | Website laten maken Brugge & Oostkamp \| Webamo | Website laten maken in Brugge of Oostkamp? … Vanaf €695 | Website laten maken in Brugge? | Service + FAQPage |
| `/website-laten-maken-oostkamp` | Website laten maken Oostkamp \| Webamo \| Webamo | … in Oostkamp? … Vanaf €695 | Website laten maken Oostkamp | Service + FAQPage |
| `/website-laten-maken-torhout` | Website laten maken Torhout \| Webamo \| Webamo | … in Torhout? … | Website laten maken Torhout | Service + FAQPage |
| `/website-laten-maken-wingene` | Website laten maken Wingene \| Webamo \| Webamo | … in Wingene? … | Website laten maken Wingene | Service + FAQPage |
| `/website-laten-maken-zedelgem` | Website laten maken Zedelgem \| Webamo \| Webamo | … in Zedelgem? … | Website laten maken Zedelgem | Service + FAQPage |
| `/meer-offertes-met-website` | Meer offertes met website \| Webamo voor vakmannen \| Webamo | Voor schrijnwerkers, schilders, dakwerkers | Meer offertes met website | Service + FAQPage |
| `/website-met-automatische-opvolging` | Website met automatische opvolging \| Webamo \| Webamo | Site + CRM-flow | Website met automatische opvolging | Service + FAQPage |
| `/google-reviews-automatiseren` | Google reviews automatiseren \| Webamo \| Webamo | Meer reviews, zonder handmatig vragen | Google reviews automatiseren | Service + FAQPage |
| `/minder-administratie` | Minder administratie voor vakmannen \| Webamo \| Webamo | Automatisatie voor vakmannen | Minder administratie | Service + FAQPage |
| `/website-voor-vakmannen` | Website voor vakmannen \| Webamo Brugge \| Webamo | Schrijnwerkers, schilders, dakwerkers. Vanaf €695 | Website voor vakmannen | Service + FAQPage |
| `/privacy` | Privacybeleid \| Webamo | Privacybeleid van Webamo | Privacybeleid | geen |
| `/cookies` | Cookiebeleid \| Webamo | Cookies op webamo.be | Cookiebeleid | geen |

Er is geen pagina `/vakmannen`. Smart-ijs en Luxapaint staan niet in de code. Er is geen pagina voorwaarden.

De stadspagina's en de vijf automatisatie-pagina's gebruiken hetzelfde sjabloon. Hun titel bevat al `| Webamo`. De layout plakt er nog eens `| Webamo` achter. Daardoor staat het merk twee keer in de title. Dat maken we recht als we die pagina's aanraken. De homepage-titel laten we exact zoals hij is.

### Homepage nu, van boven naar onder

1. Hero. Eyebrow "Webdesign in Brugge & Vlaanderen". H1 "Minder rompslomp. Meer klanten." Knoppen "Gratis gesprek plannen" en "Bekijk cases".
2. Statistieken: "4+ cases", "1w levertijd", "100% op maat".
3. Lopende balk: Brugge, Oostkamp, West-Vlaanderen, 1 week, Airtable, lokale SEO.
4. Vier problemen (Google, leads, verouderde site, herhaalwerk).
5. Vijf diensten, inclusief "Onze AI-Agents".
6. Werkwijze in 3 stappen.
7. Cases: enkel de vier die in de code staan.
8. Quote van Robby Seynaeve (Dakralux).
9. Slot-CTA naar contact en tarieven.

De homepage heeft geen prijzenblok en geen FAQ.

### Interne links

Navigatie: Diensten, Cases, Tarieven, knop Gratis gesprek naar `/contact`.

Footer, en die anchors willen we houden:

- Website laten maken Brugge → `/webdesign-brugge`
- Website laten maken Oostkamp → `/website-laten-maken-oostkamp`
- Website laten maken Torhout → `/website-laten-maken-torhout`
- Website laten maken Zedelgem → `/website-laten-maken-zedelgem`
- Website laten maken Wingene → `/website-laten-maken-wingene`
- Meer offertes met website, Website met automatische opvolging, Google reviews automatiseren, Minder administratie, Website voor vakmannen

Contact in de footer en op `/contact`: +32 493 527 360, info@webamo.be, WhatsApp `https://wa.me/32493527360`, tekst "Brugge, West-Vlaanderen".

### Sitemap, robots, redirects in code

`/sitemap.xml` bevat 20 URL's, allemaal op `https://webamo.be`, lastmod 2026-05-29. `/vakmannen` staat er niet in. Smart-ijs en Luxapaint ook niet.

`/robots.txt` laat alles toe en wijst naar `https://webamo.be/sitemap.xml`.

In `next.config.ts` staat één redirect: `/privacybeleid` → `/privacy` (permanent, dat is een 308). Er is geen `vercel.json`.

### Schema

Op elke pagina staat een `LocalBusiness`:

- Naam Webamo, url `https://webamo.be`
- Telefoon +32493527360, e-mail info@webamo.be
- Adres: enkel locality Brugge, regio West-Vlaanderen, land BE. Geen straat. Dat blijft zo. Er staat nergens een privé-adres op de site.
- Geo-punt: centrum van Brugge (51.2093, 3.2247)
- areaServed: Brugge, Oostkamp, Torhout, Zedelgem, Wingene, West-Vlaanderen, Vlaanderen
- `AggregateRating` (score 5, twee reviews) plus de quotes van Rufino (RB Schilderwerken) en Robby Seynaeve (Dakralux)

Search Console ziet daar review-sterren op de homepage ("Reviewfragmenten"). Die halen we weg. Google wil geen sterren op je eigen site op basis van eigen quotes. De quotes zelf mogen op de casepagina blijven, als gewone tekst.

Verder: `WebSite` globaal, `WebPage` op de homepage, `ContactPage` op contact, `Service` op diensten, Brugge en de SEO-landings, `FAQPage` op tarieven, Brugge en de SEO-landings, `BreadcrumbList` op een case.

### www en non-www

Dit is de split.

| Aanroep | Eerste antwoord | Waar je landt |
| --- | --- | --- |
| `http://webamo.be/` | 308 naar `https://webamo.be/` | daarna 307 naar `https://www.webamo.be/` |
| `https://webamo.be/` | 307 naar `https://www.webamo.be/` | www, status 200 |
| `http://www.webamo.be/` | 308 naar https www | www, status 200 |
| `https://www.webamo.be/` | 200 | www serveert de site |
| `https://www.webamo.be/tarieven/` | 308 naar `/tarieven` | slash valt weg, dat is goed |

De HTML op www zegt toch `canonical` = `https://webamo.be`. Hetzelfde geldt voor de sitemap, Open Graph en alle JSON-LD. De 307 zit op de Vercel-rand, vóór Next.js. Een redirect in de code alleen stopt die 307 niet.

Search Console, 8 december 2026:

- `https://webamo.be/` is geïndexeerd. Google canonical = `https://webamo.be/`. Jouw canonical = dezelfde.
- `https://www.webamo.be/` staat als "Alternatieve pagina met correcte canonieke tag". Google canonical wijst naar het apex-domein.

Query "website laten maken brugge", België, 1 sep–7 dec 2026:

| URL | Apparaat | Vertoningen | Gem. positie |
| --- | --- | --- | --- |
| `https://www.webamo.be/` | mobiel | 13 | 9,2 |
| `https://www.webamo.be/` | desktop | 82 | 12,6 |
| `https://webamo.be/` | mobiel | 18 | 43,7 |
| `https://webamo.be/` | desktop | 25 | 45,6 |
| `https://www.webamo.be/webdesign-brugge` | desktop | 732 | 22,1 |
| `https://www.webamo.be/webdesign-brugge` | mobiel | 188 | 26,9 |

Twee dingen vallen op. Google toont twee hosts voor dezelfde pagina. En `/webdesign-brugge` krijgt veel meer vertoningen op die query dan de homepage. De gemiddelde positie in dit venster is geen 1. Een nummer 1 die je lokaal in Brugge ziet, zit niet altijd in dit gemiddelde. We behandelen de titel én `/webdesign-brugge` allebei als beschermd.

In dit venster staan 0 klikken op die exacte query. De pagina die de vertoningen draagt, is vooral `/webdesign-brugge`.

### Voorstel voor één host

Canonical host: `https://webamo.be` (zonder www).

Waarom die, en niet www. Google heeft het apex-domein al gekozen. Elke canonical, de sitemap en de JSON-LD wijzen daar al naartoe. www rankt in het gemiddelde iets hoger, omdat Google die URL nog als alternatief toont. Een vaste redirect van www naar apex legt die signalen samen op de URL die Google al wil.

Zo doe je het in Vercel. De code kan de huidige 307 niet overschrijven.

1. Vercel → het project van webamo → Settings → Domains.
2. Zet `webamo.be` als primair domein. Dat is het domein dat de site toont, zonder redirect.
3. Zet bij `www.webamo.be`: Redirect to `webamo.be`.
4. Daarna meten we met curl.

Is die redirect een 307 (tijdelijk), dan is ze te zwak. Dan haal je in datzelfde Domains-scherm de redirect tussen de twee domeinen weg, en koppel je beide aan Production. In fase 2 zetten we dan een permanente redirect in `next.config.ts`: host `www.webamo.be` naar `https://webamo.be/:path*` met `permanent: true` (308). Google behandelt 308 gelijk aan 301.

Die code schrijven we pas nadat jij de primary hebt omgezet. Anders ontstaat een lus: apex stuurt naar www, en de code stuurt www terug naar apex.

Canonicals in de code blijven op `https://webamo.be`. Die hoeven niet om naar www.

### Wat moet blijven voor de ranking

- De homepage-title, exact: `Website laten maken Brugge & West-Vlaanderen`. In fase 2 zetten we die als `title.absolute`, zodat een Next-update er geen `| Webamo` achter plakt.
- Elke bestaande URL. Niks verdwijnt zonder 301.
- De H1 en title van `/webdesign-brugge`: "Website laten maken in Brugge?" en "Website laten maken Brugge & Oostkamp".
- De H1's van de gemeenten: "Website laten maken Oostkamp / Torhout / Wingene / Zedelgem".
- De footer-anchors met diezelfde woorden.
- De frase "website laten maken" vooraan in de meta description van de homepage en de gemeente-pagina's.
- De WebPage-naam in de JSON-LD gelijk trekken met de title, zonder extra `| Webamo`.

Het keyword zit nu niet in de homepage-H1. Het zit in de title, de meta description, de JSON-LD-naam, de footer-link naar `/webdesign-brugge`, en de H1 van die Brugge-pagina.

### Prijzen die nu afwijken

Dit staat live op `/tarieven` en in de FAQ's. De nieuwe prijzen moeten overal gelijk, in dezelfde release. Anders toont Google twee lijsten.

| | Nu op de site | Nieuw, volgens dit plan |
| --- | --- | --- |
| BASIS | €695 + €45/maand | €695 excl. btw |
| STARTER | €895 + €67/maand, badge Populair | €870 excl. btw, aanbevolen |
| GROEI | €1.295 + €95/maand | €1.850 excl. btw |
| Webshop | Eigen pakket €1.500 + €65/maand, tot 50 producten | Extra, vanaf +€1.500 |
| Automations | vanaf €495, onderhoud optioneel +€45/maand | vanaf €300 |
| Onderhoud | Inbegrepen per pakket (€45 / €67 / €95). Extra werk €75/uur. Jaar = 11 maanden. | vanaf €75/maand, of per jaar met korting |
| FAQ-teksten | Herhalen €895, €495 en €45/maand op tarieven én gemeente-pagina's | Dezelfde nieuwe bedragen |

€695 als startprijs blijft. Die staat ook in meta descriptions. Die zin mag blijven.

### Lighthouse

Meting 9 december 2026, Lighthouse 12, mobiel, op `https://www.webamo.be/`.

- Performance: 95
- SEO: 100
- LCP: 2,8 s (het zwakke punt)
- FCP 1,0 s, CLS 0, TBT 90 ms

Het doel (90 of hoger) haalt de homepage nu. Na het redesign meten we opnieuw. Grote casefoto's mogen de LCP niet omhoog duwen. Eén beeld met afmetingen, de rest onder de vouw.

De SEO-score van 100 ziet de host-split niet. Die lossen we apart op.

### Cijfers die van de homepage af gaan

- "4+ cases"
- "1w" en "100% op maat" in dezelfde balk. De levertijd mag in de werkwijze blijven, als zin, niet als scorebord.
- De nep-rang "01" tegenover "14" in het pijnpuntenblok. Dat blok verdwijnt van de homepage.

De zin "van 0 naar online gevonden in 6 maanden" blijft op de Dakralux-case. Die stond er al, als resultaat van die klant. We verzinnen geen nieuwe cijfers. Ontbrekende cijfers worden `[CIJFER]` in dit plan, en blijven weg op de site tot jij ze aanlevert.

---

## 2. Plan per pagina

Toon: Nederlands, "je", korte zinnen. Geen jargon. Geen belofte die we niet hard kunnen maken.

### Homepage

De volgorde hieronder is de paginavolgorde. De title blijft `Website laten maken Brugge & West-Vlaanderen`.

Voorgestelde meta description, keyword vooraan:

> Website laten maken in Brugge, Oostkamp en West-Vlaanderen? Webamo bouwt websites en webshops voor lokale zaken. Gevonden worden, online verkopen, minder werk.

#### 1. Hero

- Eyebrow: Webdesign in Brugge & West-Vlaanderen
- H1: Websites en webshops die lokale zaken meer klanten opleveren
- Sub: Gevonden worden in Google, online verkopen en minder werk achter de toog. Gebouwd op maat in Oostkamp.
- Eén zin eronder, voor het keyword: Website laten maken in Brugge en West-Vlaanderen? Dat doen we vanuit Oostkamp. De woorden "Website laten maken in Brugge" linken naar `/webdesign-brugge`.
- Prijsanker: Website vanaf €695 excl. btw
- Knoppen: Gratis gesprek plannen → `/contact`. Bekijk de case Smart-ijs → `/cases/smart-ijs` (tot die pagina live is, anker `#smart-ijs` op deze pagina).
- Geen statistiekenbalk.

**Risico van de nieuwe H1.** Laag tot middel, als we de rest laten staan.

De huidige H1 draagt het keyword niet. De title wel, en die blijft letterlijk gelijk. Het gevaar zit ergens anders: de title wijzigen, `/webdesign-brugge` verzwakken, of de anchor "Website laten maken Brugge" uit de footer halen. Dat doen we niet.

Mitigatie:

- Title exact houden, via `title.absolute`.
- De zin met "Website laten maken in Brugge" in de hero, met link naar `/webdesign-brugge`.
- Een H2 lager op de pagina: "Website laten maken in Brugge, vanuit Oostkamp."
- Footer-anchors blijven.
- H1 en title van `/webdesign-brugge` blijven.
- JSON-LD WebPage-naam gelijk aan de title.

#### 2. Case Smart-ijs

H2: Smart-ijs in Wingene verkoopt ook online

Korte tekst: Smart-ijs is een ijssalon in Wingene. Ze wilden online verkopen, en hun kassa houden.

Wat we bouwden, als lijst:

- Website
- Webshop
- Koppeling met de kassa (Qguard)
- Admin voor producten en bestellingen
- Nieuwsbrief
- Kortingscodes

Beeldplaatsen, jij levert de foto's: `[FOTO webshop]`, `[FOTO bestelling in de kassa]`, `[FOTO admin]`.

Quote: `[QUOTE]`. Geen quote verzinnen. Is er geen quote, dan laten we het blok weg.

Resultaatregel enkel met cijfers die jij doorstuurt: `[CIJFER]`. Zonder cijfers geen resultaatregel.

Link: Bekijk het project → `/cases/smart-ijs`.

#### 3. Wat we doen

H2: Wat we doen

Drie blokken, geen vijf. AI-agents gaan van de homepage af. Ze mogen lager op `/diensten` blijven.

1. Website. Gevonden worden in Google. Een snelle site op de telefoon. Duidelijke teksten. Mensen in je buurt zien wat je verkoopt en hoe ze je bereiken.
2. Webshop en bestellen. Online verkopen, gekoppeld aan je kassa. Zin die blijft staan: "Je houdt je kassa. Wij bouwen de webshop eromheen."
3. Automations. Minder administratie. Aanvragen komen in je CRM. Nieuwsbrief. Reservaties.

#### 4. Voor wie

H2: Voor lokale zaken

Voorbeelden in gewone taal: ijssalon, traiteur, bakker, café of restaurant, winkel, recreatie.

Korte zin: Je wil meer klanten aan de toog, en verkopen als je dicht bent.

Duidelijke link, eigen regel: Ben je vakman? → `/vakmannen`

#### 5. Cases

H2: Projecten

Zes kaarten. Naam, één zin, link. Geen verzonnen resultaat.

| Case | Staat nu | Zin op de kaart |
| --- | --- | --- |
| Smart-ijs | nieuw | IJssalon in Wingene. Website, webshop en kassa. |
| Luxapaint | nieuw | `[WAT WE BOUWDEN]` |
| RB Schilderwerken | `/cases/rb-schilderwerken` | Schilder in Torhout. Site en offerte-aanvraag. |
| Van Waes Schilderwerken | `/cases/van-waes-schilderwerken` | Schilder aan de kust. Site en opvolging van aanvragen. |
| Dakralux | `/cases/dakralux` | Dakwerker in West-Vlaanderen. Site en CRM. |
| KH Reflexologie | `/cases/kh-reflexologie` | Praktijk bij Brugge. Site en afspraakaanvraag. |

De quote van Robby blijft op de Dakralux-case, niet als sterrenblok op de homepage.

#### 6. Prijzen

H2: Heldere prijzen

Drie kaarten, allemaal excl. btw:

- BASIS, €695
- STARTER, €870, label "Aanbevolen"
- GROEI, €1.850

Onder de kaarten, geen vierde kaart:

- Webshop vanaf +€1.500
- Automations vanaf €300
- Onderhoud vanaf €75 per maand, of per jaar met korting

Link: Alle details → `/tarieven`

De opsomming per pakket (wat er in BASIS, STARTER en GROEI zit) houden we zoals nu, tot jij ze wijzigt. We verzinnen geen nieuwe scope bij de nieuwe prijs. De huidige lijst staat in `src/lib/data.ts`.

`/tarieven` krijgt in dezelfde release dezelfde bedragen. Ook de FAQ-antwoorden op de gemeente-pagina's, die nu €45/maand en €495 herhalen.

#### 7. Werkwijze

H2: Zo werken we

1. Gratis gesprek. We bekijken je zaak, je kassa en wat je online wil. Geen verplichting.
2. Bouwen en lanceren. We bouwen de site of de webshop en zetten ze live.
3. Klanten binnenhalen. Je wordt gevonden. Je verkoopt online. Aanvragen lopen naar je CRM.

De oude stap 3 ("leads in Airtable, jij focust op je vak") was op vakmannen geschreven. Die toon gaat van de homepage af.

#### 8. FAQ

H2: Vragen

Zes vragen. FAQPage-schema, enkel deze vragen. Geen review-schema.

1. Wat kost een website? Een website start bij €695 excl. btw. STARTER is €870. GROEI is €1.850. Een webshop en automations zijn een extra. Alle prijzen zijn excl. btw.
2. Hoe snel is het klaar? Voor een website rekenen we één tot twee weken, zoals de site nu al zegt. Een webshop duurt langer. De termijn spreken we af in het gesprek. Geen vaste belofte voor een webshop tot jij die geeft.
3. Koppelen jullie aan mijn kassa? Je houdt je kassa. Wij bouwen de webshop eromheen. Bij Smart-ijs is dat Qguard. Een andere kassa bekijken we in het gesprek.
4. Kan ik zelf aanpassen? In een webshop pas je producten, prijzen en kortingscodes zelf aan in het admin. Teksten op een gewone site passen we aan binnen het onderhoud. Grote wijzigingen plannen we samen.
5. Wat kost onderhoud? Onderhoud start bij €75 per maand, excl. btw. Per jaar betaal je met korting. Zonder die regel op de site tot jij de korting bevestigt (nu is dat 11 maanden in plaats van 12).
6. Van wie is de site? Voorstel, enkel als jij het bevestigt: de site is van jou. Teksten, foto's en het domein staan op jouw naam. Wij beheren de techniek zolang het onderhoud loopt. Dit staat nu nergens in de privacy- of cookiepagina. We zetten het pas online na jouw ja.

#### 9. Slot

H2: Plan een gratis gesprek

Tekst: Vertel wat je verkoopt. We zeggen eerlijk wat je nodig hebt.

- Knop: Gratis gesprek plannen → `/contact`
- Telefoon: +32 493 527 360
- WhatsApp: dezelfde link als nu

Geen tweede statistiek. Geen "4+ cases".

### Nieuwe pagina `/vakmannen`

Voor schilders, dakwerkers en schrijnwerkers. Eigen URL, naast de homepage, niet in plaats van de gemeente-pagina's.

- Title (absolute, zodat hij niet verdubbelt): Website voor vakmannen West-Vlaanderen
- Meta: Website voor vakmannen in West-Vlaanderen. Een site met offerteformulier en foto's. Aanvragen lopen automatisch naar je CRM. Webamo, regio Brugge.
- Eyebrow: Vakmannen · West-Vlaanderen
- H1: Website voor vakmannen in West-Vlaanderen
- Sub: Een site die offertes binnenhaalt terwijl je op de werf staat. Aanvragen komen vanzelf in je CRM.

Blokken:

1. Het probleem. Klanten zoeken eerst op Google. Een Facebook-pagina of een oude site laat ze twijfelen.
2. Wat je krijgt. Website. Offerteformulier met foto's van de werken. Elke aanvraag in je CRM, met een bevestiging naar de klant.
3. Cases: Luxapaint, RB Schilderwerken, Van Waes Schilderwerken, Dakralux. KH Reflexologie niet op deze pagina.
4. Korte prijslink: Website vanaf €695 excl. btw → `/tarieven`
5. FAQ, drie vragen, met FAQPage: wat kost het, hoe snel, moet ik zelf teksten schrijven. Zelfde bedragen als de homepage. Bestaande zin "jij levert foto's, wij schrijven de teksten" mag blijven.
6. CTA: Gratis gesprek, telefoon, WhatsApp.

Schema op deze pagina: `Service`, areaServed West-Vlaanderen, provider = de organisatie. Geen reviews.

Interne links naartoe: de regel "Ben je vakman?" op de homepage, en een footerlink. De navigatie blijft Diensten, Cases, Tarieven.

**Bestaande URL `/website-voor-vakmannen`.** Die houden we. Ze heeft een eigen H1 "Website voor vakmannen" en staat in de sitemap. We zetten er een duidelijke link op naar `/vakmannen`. We kopiëren de nieuwe pagina niet letterlijk, zodat de twee URL's niet hetzelfde zeggen.

Wil je één URL, dan gaat `/website-voor-vakmannen` met een 301 naar `/vakmannen`. Dat is niet de default. Zie de open vragen.

### Wat er met de andere pagina's gebeurt

| URL | Actie |
| --- | --- |
| `/` | Nieuwe opbouw, zelfde URL, zelfde title |
| `/diensten` | Houden. Copy bijwerken naar de drie lijnen: website, webshop aan de kassa, automations. AI-agents lager op de pagina, niet schrappen. H1 mag scherper, de URL blijft. |
| `/cases` | Houden. Smart-ijs en Luxapaint toevoegen. De intro belooft nu "concrete cijfers". Die zin wordt "echte projecten", tot er echte cijfers zijn. |
| `/cases/smart-ijs` | Nieuw. Zelfde opbouw als de andere cases. Alleen feiten die jij aanlevert. |
| `/cases/luxapaint` | Nieuw. Zelfde regel. |
| `/cases/rb-schilderwerken`, `/van-waes-schilderwerken`, `/dakralux`, `/kh-reflexologie` | Houden. URL, quote en feiten blijven. |
| `/tarieven` | Houden. Prijzen gelijk trekken met de homepage, in dezelfde release. FAQPage blijft, met de nieuwe bedragen. H1 mag blijven. |
| `/contact` | Houden. Vestigingstekst wordt Oostkamp, werkgebied Brugge en West-Vlaanderen. Formulier blijft. |
| `/webdesign-brugge` | Houden, bijna letterlijk. Title en H1 blijven. Enkel een zin over webshops en een link naar de homepage-case, als dat de H1 niet verdringt. Deze pagina trekt de meeste vertoningen op de hoofdquery. |
| `/website-laten-maken-oostkamp` | Houden. Title en H1 blijven. Dubbele `\| Webamo` eraf. Eén alinea verbreden: niet alleen vakmannen, ook lokale zaken en een webshop. Keyword blijft in title, H1, eerste alinea en footer. |
| `/website-laten-maken-torhout` | Zelfde als Oostkamp. |
| `/website-laten-maken-wingene` | Zelfde. Hier een echte link naar de case Smart-ijs, want Wingene. |
| `/website-laten-maken-zedelgem` | Zelfde als Oostkamp. |
| `/meer-offertes-met-website` | Houden. Blijft de vakmannen-invalshoek. Prijs in de FAQ gelijk trekken. Link naar `/vakmannen`. |
| `/website-met-automatische-opvolging` | Houden. Prijs in de FAQ van €495 naar vanaf €300. |
| `/google-reviews-automatiseren` | Houden. Geen review-schema op webamo.be. De pagina mag uitleggen dat je klanten om een Google-review vraagt. |
| `/minder-administratie` | Houden. Prijs in de FAQ gelijk trekken. |
| `/website-voor-vakmannen` | Houden, met link naar `/vakmannen`. Zie hierboven. |
| `/vakmannen` | Nieuw. |
| `/privacy`, `/cookies` | Niet herschrijven. |
| `/privacybeleid` | Blijft doorverwijzen naar `/privacy`. |

Geen andere URL gaat weg. Dus geen nieuwe 301 voor inhoud, buiten de host-redirect en de bestaande privacy-redirect.

---

## 3. SEO en techniek (pas in fase 2, na jouw ja)

- Homepage-title blijft `Website laten maken Brugge & West-Vlaanderen`. Niet verlengen. Het keyword staat al vooraan, en de live titel is precies die zin.
- Elke bestaande URL blijft. Nieuwe URL's: `/vakmannen`, `/cases/smart-ijs`, `/cases/luxapaint`.
- Redirects:
  - `/privacybeleid` → `/privacy` blijft.
  - www → `https://webamo.be` wordt een vaste redirect, via de Vercel-instelling hierboven. Code-redirect enkel als Vercel een 307 blijft sturen.
  - Trailing slash blijft wegvallen, zoals nu (`/tarieven/` → `/tarieven`).
  - Geen 301 van gemeente-pagina's, cases of `/webdesign-brugge`.
- Eén canonical host: `https://webamo.be`. Sitemap, canonicals en JSON-LD blijven op die host. Ze kloppen dan met de URL die de bezoeker ziet.
- Schema organisatie: `@type` `ProfessionalService` en `LocalBusiness`. Adres op gemeenteniveau Oostkamp, regio West-Vlaanderen, land BE. Geen straat, geen huisnummer. Geo-punt verhuist van Brugge-centrum naar de gemeente Oostkamp. areaServed: West-Vlaanderen, plus Brugge, Oostkamp, Torhout, Zedelgem en Wingene. `AggregateRating` en `Review` gaan eraf.
- Zichtbare tekst "Brugge, West-Vlaanderen" in footer en contact wordt "Oostkamp, West-Vlaanderen". Brugge blijft in titels, H1's en de footer-anchors. Zo klopt het adres met de schema, en blijft het zoekwoord staan.
- Sitemap: alle huidige URL's, plus `/vakmannen` en de twee nieuwe cases. Lastmod bijwerken. Sitemap-URL blijft `https://webamo.be/sitemap.xml`.
- Robots blijft open.
- Mobiel eerst. De layout is dat nu al. Nieuwe blokken stapelen op een smal scherm, prijskaarten onder elkaar, casefoto's met vaste verhouding.
- Lighthouse-doel na de bouw: performance en SEO allebei 90 of hoger, mobiel. Nu 95 en 100. Opnieuw meten voor we mergen. Let op LCP bij de Smart-ijs-foto's.
- Titles van SEO-landings: het tweede `| Webamo` eraf, door de suffix uit de titelstring te halen en de layout-template zijn werk te laten doen. Homepage niet via die template laten lopen.

---

## 4. Wat we niet doen

- Geen cijfers of reviews verzinnen.
- Privacy, cookies en voorwaarden niet herschrijven. Voorwaarden bestaan niet als pagina. Die maken we niet in dit redesign, tenzij je dat apart vraagt.
- Niks naar `main` pushen vanuit dit plan.
- Geen sleutels of tokens in code of in dit document.
- De huisstijl niet vervangen.

---

## 5. Open vragen

1. Akkoord dat `https://webamo.be` de canonical host wordt, en www daar vast naartoe gaat? Jij zet dat in Vercel → Settings → Domains. Zie de stappen in hoofdstuk 1.
2. Smart-ijs: kan je drie foto's sturen (webshop, kassa, admin) en een quote? Cijfers enkel als je ze echt hebt. Anders laten we de resultaatregel weg.
3. Luxapaint: wat is er gebouwd, welke URL, is er een foto en een quote?
4. Klopt +32 493 527 360 nog voor telefoon én WhatsApp?
5. Is de webshop +€1.500 een toeslag bovenop een website, of een los pakket? Blijft de huidige inhoud (tot 50 producten, Mollie of Stripe, admin) juist?
6. Vervangt onderhoud vanaf €75/maand de huidige €45 / €67 / €95? Blijft het jaarvoordeel 11 maanden betalen? Blijft de minimumperiode 12 maanden?
7. Mogen de opsommingen in BASIS, STARTER en GROEI blijven zoals ze nu zijn?
8. Welke levertijd mag op de site voor een website, en welke voor een webshop? Nu staat er één tot twee weken voor een site.
9. Mag de FAQ zeggen dat de site en het domein op naam van de klant staan?
10. `/website-voor-vakmannen` houden naast `/vakmannen`, of één pagina met een 301? Voorstel: allebei houden, met een link ertussen.
11. Mogen we "je kassa" zeggen, met Qguard als voorbeeld? Of enkel Qguard noemen?
12. Akkoord dat footer en contact "Oostkamp" als vestiging tonen, en Brugge het zoekwoord blijft?
