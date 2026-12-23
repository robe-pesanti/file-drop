# File Drop

Sito statico per GitHub Pages: carichi i file, vengono salvati nel repo (`uploads/<id>/`) e su Discord arriva un link a una pagina con un pulsante **Download** per ogni file.

## Setup (una volta sola)

1. **Crea il repo** su GitHub (es. `file-drop`) e carica questi file nella root: `index.html`, `d.html`, `common.js`, `style.css`.
   Il repo deve essere **pubblico** (serve perché chi apre il link possa scaricare senza login, e per GitHub Pages gratis).
2. **Attiva Pages**: Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
   Il sito sarà su `https://TUONOME.github.io/file-drop/`.
3. **Crea il webhook Discord**: nel canale → Modifica canale → Integrazioni → Webhook → Nuovo webhook → Copia URL.
4. **Crea il token GitHub**: Settings → Developer settings → Fine-grained tokens → Generate.
   Repository access: solo `file-drop`. Permessi: *Contents → Read and write*.
5. Apri il sito, apri **Impostazioni**, incolla repo (`TUONOME/file-drop`), token e webhook, premi Salva.

Token e webhook restano solo nel tuo browser. Chi visita il sito senza token non può caricare nulla.

## Uso

Trascina i file → *Carica e manda su Discord*. Su Discord arriva il link; chi lo apre vede i file con il bottone Download.

## Limiti

- File fino a circa 50–100 MB ciascuno (limite delle API di GitHub).
- I file sono pubblici per chiunque abbia il link (e il repo è pubblico).
- Dopo il commit il link funziona subito: la pagina `d.html` legge la lista file direttamente da GitHub.
