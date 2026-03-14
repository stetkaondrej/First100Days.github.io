# Prvních 100 dní – Ondřej Štětka @ Trikaya

Interaktivní webová aplikace pro plánování a sledování prvních 100 dní v nové roli.

## Stack

- **React 18** + **Vite** – frontend
- **Firebase** (Auth + Firestore) – autentizace a perzistence dat
- **Netlify** – hosting a deployment

---

## Lokální spuštění

### 1. Naklonuj / rozbal projekt

```bash
cd app
npm install
```

### 2. Nastav Firebase

1. Jdi na [Firebase Console](https://console.firebase.google.com/)
2. Vytvoř nový projekt (nebo použij existující)
3. Přidej **Web app** (`</>` ikona)
4. Zkopíruj config hodnoty

5. Povol **Authentication → Sign-in method → Google** → Enable
   - Project support email = tvůj Gmail
6. Přidej Authorized domain: doménu Netlify (např. `moje-app.netlify.app`) v
   Authentication → Settings → Authorized domains
7. Povol **Firestore Database** → Create database → **Production mode**

8. Nastav Firestore **Security Rules** (pouze ty máš přístup):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

8. Zkopíruj `.env.example` → `.env` a vyplň hodnoty:

```bash
cp .env.example .env
```

### 3. Spusť vývojový server

```bash
npm run dev
```

---

## Deployment na Netlify

### Přes Netlify UI

1. Push projekt na GitHub
2. Jdi na [app.netlify.com](https://app.netlify.com) → **Add new site**
3. Vyber repository
4. Build nastavení:
   - **Base directory**: `app`
   - **Build command**: `npm run build`
   - **Publish directory**: `app/dist`
5. Přidej **Environment variables** (stejné jako v `.env`):
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`

### Přes Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

---

## Funkce

- 📅 **Kalendář 100 dní** s barevným zvýrazněním aktuálního dne
- 🎯 **Cíle** pro 3M / 6M / 1 rok / 3 roky
- 🗺️ **Stakeholder mapa** – editovatelná tabulka
- 📚 **Learning agenda** – checklisty pro business, kulturu, lidi
- ⚡ **Akční plán** – quick wins + long-term bets
- 🪞 **Reflexe** – co nechci opakovat, osobní hranice, deník
- 🔐 **Google Sign-In** – data jsou přístupná jen přes tvůj Google účet
- 💾 **Automatické ukládání** do Firebase Firestore (debounced 1,5s)
- 📱 **Responzivní design** – funguje na mobilu i desktopu
