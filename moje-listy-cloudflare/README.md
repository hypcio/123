# Centrum List – Cloudflare Pages + KV

Prosta aplikacja do synchronizacji checklist między telefonem a komputerem, chroniona kodem PIN.

## Struktura plików
- `index.html` – interfejs z rozwijanymi folderami i ekranem PIN
- `functions/api/state.js` – backend API zapisujący stan w Cloudflare KV

## Jak uruchomić na Cloudflare Pages (5 minut)

1. Wrzuć ten folder na prywatne repozytorium na **GitHub** (np. `moje-listy`).
2. W panelu **Cloudflare**:
   - Wejdź w **Storage & Databases → KV** i utwórz nowy namespace o nazwie np. `moje_listy_kv`.
   - Wejdź w **Workers & Pages → Create → Pages → Connect to Git** i wybierz repozytorium `moje-listy`.
   - W ustawieniach budowania zostaw **Build command** puste i **Build output directory** jako `/` (lub puste), kliknij **Save and Deploy**.
3. Podepnij bazę KV i ustaw swój PIN:
   - Wejdź w projekt na Cloudflare Pages → **Settings → Functions → KV namespace bindings** → kliknij **Add binding**:
     - **Variable name:** `LISTS_KV` (dokładnie tak, wielkimi literami)
     - **KV namespace:** wybierz utworzony `moje_listy_kv`
   - Wejdź w **Settings → Environment variables** → dodaj zmienną:
     - **Variable name:** `APP_PIN`
     - **Value:** Twój wybrany kod PIN (np. `4829`)
4. Przejdź do zakładki **Deployments** i kliknij **Retry deployment** (żeby Cloudflare aktywował podpięte `LISTS_KV` i `APP_PIN`).
