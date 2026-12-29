# DGS Games — sito ufficiale

Prima versione del sito ufficiale DGS Games. Il sito è realizzato con HTML, CSS e JavaScript vanilla; i contenuti vengono caricati da file JSON e possono essere aggiornati tramite Pages CMS.

## Contenuto del progetto

- `index.html` — struttura della single page e template per pagine di dettaglio.
- `assets/css/styles.css` — stile responsive, palette nero/rosso/bianco.
- `assets/js/app.js` — caricamento dei contenuti, rendering dei progetti/news/pagine e menu mobile.
- `assets/img/` — simbolo DGS Games e favicon.
- `content/site.json` — testi della homepage e informazioni del fondatore.
- `content/projects.json` — elenco dei progetti.
- `content/news.json` — notizie e devlog.
- `content/pages.json` — pagine aggiuntive gestibili dal CMS.
- `.pages.yml` — configurazione di Pages CMS.
- `.github/workflows/deploy.yml` — pubblicazione automatica su GitHub Pages.

## 1. Anteprima sul computer

Apri la cartella in Visual Studio Code. Per caricare i file JSON correttamente, avvia un piccolo server locale dalla cartella principale del progetto:

```bash
python -m http.server 8000
```

Apri poi `http://localhost:8000` nel browser. In alternativa puoi usare l'estensione Live Server di Visual Studio Code.

Non aprire `index.html` direttamente con doppio clic: i browser normalmente bloccano le richieste `fetch()` ai file JSON quando la pagina usa il protocollo `file://`.

## 2. Pubblicazione su GitHub Pages

1. Crea un repository GitHub chiamato, ad esempio, `dgs-games`.
2. Per usare GitHub Pages con GitHub Free, imposta il repository come **Public**. GitHub documenta Pages su repository pubblici per i piani Free.
3. Carica tutti i file e le cartelle di questo progetto nella radice del repository.
4. Fai il primo commit sul branch `main`.
5. Nel repository apri **Settings → Pages** e scegli **GitHub Actions** come Build and deployment source.
6. Il workflow incluso pubblicherà automaticamente il sito a ogni push sul branch `main`.

Il sito sarà prima disponibile all'indirizzo GitHub Pages assegnato al repository. Il dominio personalizzato si potrà collegare dopo averlo acquistato.

## 3. Collegare Pages CMS

1. Vai su [Pages CMS](https://app.pagescms.org/) e accedi con GitHub.
2. Installa/autorizza la GitHub App di Pages CMS sull'account che contiene il repository `dgs-games`.
3. Apri il repository da Pages CMS. Il file `.pages.yml` è già presente nella radice e definisce i contenuti modificabili.
4. Da **Homepage content** puoi modificare i testi della pagina iniziale e la presentazione del fondatore.
5. Da **Projects** puoi aggiungere un gioco. Compila titolo, slug, descrizione, stato e immagine. Lascia **Show on website** disattivato finché non vuoi renderlo pubblico.
6. Da **News and devlogs** puoi creare aggiornamenti e diari di sviluppo.
7. Da **Additional pages** puoi aggiungere pagine informative. Per mostrarle nel menu, attiva **Show in navigation**.

Pages CMS salva le modifiche come commit GitHub. Se il push arriva su `main`, il workflow di GitHub Pages avvia una nuova pubblicazione. Le voci contrassegnate come non pubblicate non vengono mostrate sul sito.

## 4. Collegare il dominio personalizzato

Il dominio non è ancora inserito perché deve essere scelto/acquistato. Quando lo avrai:

1. Nel repository apri **Settings → Pages → Custom domain** e inserisci il dominio (ad esempio `www.esempio.com`).
2. Segui le istruzioni mostrate da GitHub per aggiungere i record DNS presso il registrar/provider dove hai acquistato il dominio.
3. Se usi `www`, il provider DNS richiede normalmente un record `CNAME` verso il dominio GitHub Pages indicato da GitHub. Per un dominio senza `www` (apex) si usano record `A`, `ALIAS` o `ANAME`, a seconda del provider.
4. Dopo la propagazione DNS, abilita **Enforce HTTPS** nelle impostazioni Pages quando l'opzione diventa disponibile.

GitHub raccomanda di verificare il dominio e di configurare anche il sottodominio `www` quando usi un dominio apex. Consulta la [documentazione ufficiale sui domini personalizzati GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages). Non copiare record DNS da guide non aggiornate: usa quelli indicati da GitHub per il tuo repository.

## 5. Come aggiungere un progetto

Da Pages CMS → **Projects** → aggiungi una voce. Esempio dei campi principali:

- **Title:** il nome del gioco.
- **Slug:** `my-first-game` (minuscolo, parole separate da trattini).
- **Summary:** descrizione breve mostrata nella scheda.
- **Body:** descrizione estesa mostrata nella pagina di dettaglio.
- **Status:** Concept / In development / Coming soon / Released.
- **Cover:** immagine caricata nella libreria media.
- **Show on website:** attivalo quando vuoi pubblicare la scheda.

Il sito crea automaticamente una scheda e una pagina di dettaglio con URL del tipo `?project=my-first-game`.

## 6. Note importanti

- Non è richiesto un database né un backend.
- Non sono inclusi moduli di contatto, analytics, cookie di tracciamento o social link: potranno essere aggiunti in futuro.
- I testi del sito sono in inglese; questo README è in italiano per facilitare la gestione.
- Il progetto non include moduli di contatto, analytics o cookie di tracciamento. Il provider di hosting può comunque elaborare i dati tecnici necessari a servire il sito.
- Le pagine aggiuntive e i dettagli di progetti/news usano un template comune e URL con query string. Per pagine SEO indipendenti e URL puliti, in futuro si potrà introdurre una generazione statica delle singole pagine mantenendo la stessa struttura dei contenuti.
- Le immagini caricate da Pages CMS vengono salvate in `assets/uploads/` nel repository. Preferisci JPG o WebP ottimizzati per non appesantire il sito.

## 7. Prima di andare online

- [ ] Controllare testi e grafica su smartphone e desktop.
- [ ] Scegliere e acquistare il dominio.
- [ ] Creare il repository GitHub e pubblicare su Pages.
- [ ] Collegare Pages CMS e verificare un salvataggio di prova.
- [ ] Collegare il dominio e verificare HTTPS.
- [ ] Verificare che tutte le immagini abbiano un testo alternativo significativo.

---

**DGS Games** · Independent game studio · Province of Naples, Italy

## 8. Creare pagine gioco con le sezioni visuali

La configurazione di Pages CMS include ora il campo **Page sections** nella scheda di ogni progetto. Da Pages CMS → Projects → apri o crea un progetto → Page sections puoi aggiungere, rimuovere e riordinare i blocchi della pagina.

Blocchi disponibili:

- **Text section** — titolo e testo descrittivo.
- **Features** — elenco di caratteristiche con titolo e descrizione.
- **Screenshot gallery** — immagini, descrizioni accessibili e didascalie.
- **Trailer** — video YouTube o Vimeo incorporato.
- **Call to action** — testo e pulsante verso una pagina esterna, ad esempio uno store.

Il sito renderizza queste sezioni nel template grafico comune. I campi `body` e `description` precedenti restano supportati: i progetti esistenti continuano quindi a funzionare anche senza il nuovo campo `sections`.

Per pubblicare un progetto, attiva **Show on website** (`published`). Il salvataggio in Pages CMS crea un commit GitHub; il workflow GitHub Pages già presente si occupa della pubblicazione.

Nota: le pagine progetto continuano a usare gli URL esistenti con query string, ad esempio `?project=idle-cleanup`. La generazione di URL puliti e file HTML statici individuali potrà essere una fase successiva.
