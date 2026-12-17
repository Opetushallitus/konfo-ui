# Konfo-UI

Koulutustarjonnan julkinen käyttöliittymä. React-kirjastolla kehitetty SPA (single page app), jonka varsinainen koodi sijaitsee hakemistossa `src/main/app`. 
Juurihakemiston Spring Boot -kääre tarjoilee SPA:n ympäristökohtaisten asetusten kanssa, kun sovellus asennetaan pilveen.

[![Konfo-ui](https://github.com/Opetushallitus/konfo-ui/actions/workflows/build.yml/badge.svg)](https://github.com/Opetushallitus/konfo-ui/actions/workflows/build.yml)

[![Contentful content type check](https://github.com/Opetushallitus/konfo-ui/actions/workflows/contentful-type-check.yml/badge.svg)](https://github.com/Opetushallitus/konfo-ui/actions/workflows/contentful-type-check.yml)

## Esivaatimukset

Asenna koneellesi esim NVM:ää käyttäen:

- Node.js versio 16
- NPM versio 8

## Ajaminen lokaalisti

Frontend-sovellus löytyy hakemistosta `/src/main/app`. Kaikki tämän dokumentin komennot suoritetaan kyseisessä hakemistossa, ellei toisin mainita.

Asenna ensin riippuvuudet ajamalla:

    pnpm install

Käynnistä konfo-ui kehityspalvelin:

    pnpm run start

Käyttöliittymä aukeaa osoitteeseen:

http://localhost:3005/konfo

Ympäristömuuttuja OPINTOPOLKU_PROXY_URL määrittää mihin domainiin konfo-ui:sta lähtevät konfo-backend-kyselyt ohjataan lokaalisti ajettaessa. 
Voit luoda itsellesi tiedoston `.env.development.local` ja asettaa muuttujan siellä. Tiedostoa muokkaamalla pystyy helposti käynnistämään lokaalin konfo-ui:n jotakin tiettyä ympäristöä tai lokaalia konfo-backendiä (http://localhost:3006) vasten. Katso mallia tiedostosta `.env.development`.

## Reititys

Konfo-ui on ALB:n (AWS Application Load Balancer) takana polussa `/konfo`, ja Konfon sivut ovat sen alla kieli ensimmäisenä polun osana, esim. `/konfo/fi/haku`.

Opintopolun etusivu on kuitenkin kielipolun juuressa (`/`, `/fi`, `/sv`, `/en`). Koska ALB ohjaa konfo-ui:lle vain `/konfo`-polut, nginx lisää näiden polkujen eteen `/konfo` (esim. `/fi` → `/konfo/fi`) ennen pyynnön välittämistä. Selaimen osoite ei muutu.

Frontendin reitityksessä on siksi kaksi juurta: kielipolku (`/fi`) näyttää etusivun ja `/konfo/fi/...` muut sivut. Kieli luetaan polusta kummassakin tapauksessa, ja sisäiset linkit muodostetaan samalla jaolla: etusivulle `/fi`, muille sivuille `/konfo/fi/...`.

Ruotsin- ja englanninkielisillä domaineilla etusivu ohjataan uudelleen (redirect) Opintopolun `/sv`- tai `/en`-etusivulle.

Lokaalisti Viten dev-palvelin toimii samalla tavalla, joten opintopolun etusivu aukeaa osoitteesta http://localhost:3005/fi.

## Koodin tyyli ja tarkistus (ESLint & Prettier)

Käytössä on ESlint ja Prettier koodin tyylin yhdenmukaistamiseksi ja staattiseen tarkistamiseen. Prettier ajetaan eslint-sääntönä, joten prettierin ajaminen JS/TS-tiedostoille erikseen ei ole tarpeen. Lisäksi eslint ajetaan Huskyn ja Lint-staged:n avulla Git precommit-hookissa, jolloin korjataan ne virheet/varoitukset, jotka pystytään. Jos ei kaikkea pystytty korjaamaan, commit epäonnistuu ja käyttäjän täytyy korjata jäljellä olevat ongelmat käsin.

ESLintin voi ajaa käsin komennolla `npm run lint`, tai automaattisen fiksauksen kanssa `npm run lint:fix`.

## Integraatiotestit

Koko sovellusta vasten ajettavat testit on toteutettu [Playwright](https://playwright.dev)-kirjastolla. 
Ensimmäisellä kerralla, ja aina kun Playwright-riippuvuus päivittyy, täytyy sen käyttämät selaimet riippuvuuksineen asentaa käsin komennolla:

    pnpm exec playwright install

Playwright-testit olettavat kälin löytyvän ajossa portista `3005` (ks. otsikko "Käyttöliittymän kehittäminen" yllä).
Jos haluat ajaa **kaikki** testit kannattaa käynnistää ensin sovellus komennolla:

    pnpm run preview:watch

ja ajaa sitten kaikki testit toisessa terminaalissa komennolla

    pnpm run playwright

`preview:watch` npm skiripti buildaa sovelluksen jääden tarkkailemaan muutoksia, ja käynnistää testi-palvelimen, joka servaa buildatun sovelluksen.
Testien ajaminen Viten dev-serveriä vasten (`pnpm run start`) on paljon hitaampaa kuin servattua tuotanto-buildia vasten, ja aikakatkaisuja voi tulla, vaikka rajoja on kasvatettu.

Yksittäisten testien ajamisessa ei ole niin väliä, miten sovellus on käynnistetty (`pnpm run start` tai `pnpm run preview:watch`). Kätevintä yksittäisten Playwright-testien ajaminen ja debuggaminen on käyttämällä "Visual Studio Code"-editorissa virallista Playwright-pluginia: https://playwright.dev/docs/getting-started-vscode

Yksittäisiä testejä voi myös ajaa [Playwrightin UI-moodissa](https://playwright.dev/docs/test-ui-mode), jonka saa käynnistettyä komennolla:

    pnpm run playwright:ui

### Yksikkötestit

Yksikkötestit on toteutettu [Vitest](https://vitest.dev/):llä, ja ne voi ajaa komennolla:

    pnpm run test

Yksikkötestit nimetään päätteellä `.test.js` tai `.test.ts` ja ne luodaan niihin kansioihin missä niiden testaama koodi sijaitsee. Yksikkötestit kannattaa kirjoittaa lähinnä monimutkaisille apufunktioille ja suurin osa testausta pitäisi tehdä Playwright-testeinä.

## Contentful ja TS-tyypitysten generointi

Konfo-UI lataa sisältöjä Contentful-sisällönhallintajärjestelmästä. Jotta Contentfulin rajapintojen palauttamaa dataa on helpompaa käsitellä konfo-ui:ssa, on niille generoitu TypeScript-tyypitykset käyttäen [cf-content-types-generator](https://github.com/contentful-userland/cf-content-types-generator)-työkalua.
Jos Contentful-sisällön tyypit (content types) muuttuvat, täytyy TS-tyypitykset luoda uudelleen. Etsi AWS:n Secrets Managerista utility-tililtä salaisuus nimellä "Contentful_management_api_token". Lisää seuraavanlaiset rivit `src/main/app/src/.env.local`-tiedostoon:

    CONTENTFUL_SPACE_ID=xxxxxxx
    CONTENTFUL_MANAGEMENT_API_TOKEN=xxxxx-xxxxxxxxxxxxxxxx-xxxxxxxx
    CONTENTFUL_ENVIRONMENT_ID=testi

Korvaa "xxx"-kohdat oikeilla AWS:stä löytyvillä salaisuuksilla. Environment id on "testi" tai "master" (tuotantoympäristö). Vaihtoehtoisesti "space id" löytyy myös suoraan Contentfulista ja voit generoida oman "management API" tokenin Contentfulissa ja käyttää sitä. Kehittäjän Contentful tunnukset löytyvät myös AWS:n Secrets Managerista.

Kun salaisuudet ovat paikallaan, luo tyypitykset npm-skriptillä:

    pnpm run contentful:typegen

Contentfulin sisältötyyppien yhteneväisyyden master- ja testi-ympäristöjen välillä voi tarkistaa ajamalla sitä varten luodun [Github Actions -workflown](https://github.com/Opetushallitus/konfo-ui/actions/workflows/contentful-type-check.yml).

Tarkan raportin löytää contentful-type-check actionin workflow runs historiasta.

## Konfo-backend ja TS-tyypitysten generointi

Konfo-backendin rajapintojen Swagger-määrittelystä luodut TS-tyypitykset löytyvät tiedostosta src/main/app/src/types/konfo-backend.d.ts. Tyypitykset saa generoitua uudelleen ajamalla src/main/app-kansiossa komennon:

```
pnpm openapi-typescript https://testiopintopolku.fi/konfo-backend/swagger.yaml -o ./src/types/konfo-backend.d.ts
```

Voit vaihtaa URL:n osoittamaan eri ympäristöön tai vaikka lokaalisti käynnissä olevaan konfo-backendiin.

## Spring boot (erikoistapaukset)

**Huom** lokaalidevauksessa ei todennäköisesti tarvitse koskaan käynnistää spring boottia, mutta tässä on ohjeet siihen mikäli tällainen tarve tulee.
**21.9.2026 todettu että lokaali Spring Boot -backend ei käynnisty, tässä kohtaa ei selvitellä tarkemmin koska käyttötarve on vähäinen**

Projektin saa buildattua komennolla:

`mvn clean install`

Tämän jälkeen projektin voi käynnistää lokaalisti komennolla:

`java -jar target/konfo-ui-0.1.0-SNAPSHOT.jar --spring.config.location=./konfoui-dev.yml`

tai komennolla:

`mvn spring-boot:run`

Sovellus aukeaa osoitteeseen:

http://localhost:8080/
