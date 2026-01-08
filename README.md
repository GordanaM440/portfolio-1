roomies-project/
│
├─ node_modules/              # Installerade npm-moduler
│
├─ public/                    # Statisk publik mapp
│   ├─ index.html             # HTML-entry point
│   └─ favicon.ico            # Favicon
│
├─ src/                       # Alla frontend-källfiler
│   ├─ assets/                # Bilder, ikoner, logos
│   │   ├─ images/
│   │   └─ icons/
│   │
│   ├─ components/            # Återanvändbara React-komponenter
│   │   ├─ Navbar.jsx
│   │   ├─ ProjectRoomies.jsx
│   │   ├─ Projects.jsx
│   │   ├─ Skills.jsx
│   │   └─ CarouselSection.jsx
│   │
│   ├─ pages/                 # Sidor som används i routing (om du har fler än Home)
│   │   └─ Home.jsx
│   │
│   ├─ styles/                # CSS eller Tailwind-stilar
│   │   └─ index.css
│   │
│   ├─ context/               # React Context / State management (om behövs)
│   │
│   ├─ hooks/                 # Custom hooks (om du har några)
│   │
│   ├─ utils/                 # Hjälpfunktioner, t.ex. fetch-funktioner
│   │
│   ├─ App.jsx
│   └─ main.jsx               # Vite entry point (istället för index.js)
│
├─ .gitignore                 # Ignorera node_modules, env-filer etc.
├─ eslint.config.js           # ESLint konfiguration
├─ package.json
├─ package-lock.json
├─ README.md
└─ vite.config.js


node_modules/: Alla installerade npm-paket.

public/: Statisk mapp som serveras som den är (index.html + bilder).

src/: All React-kod.

assets/: Bilder och ikoner.

components/: Små återanvändbara UI-komponenter.

pages/: Sidor i applikationen (Home, ProjectRoomies, etc.).

styles/: Globala stilar (Tailwind CSS + egna CSS-filer).

context/: Global state management (om du använder React Context).

hooks/: Custom hooks.

utils/: Hjälpfunktioner och API calls.

App.jsx: Huvudkomponent.

main.jsx: Entry-point för Vite (renderar App).

.gitignore: Ignorerar filer som inte ska till GitHub.

eslint.config.js: ESLint-konfiguration.

package.json / package-lock.json: Projektberoenden.

vite.config.js: Vite-konfiguration.

README.md: Projektpresentation.