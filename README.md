# Bodega — Costes & Promociones

App de costes de producción y calculadora de promociones cruzadas por volumen.
Originalmente construida como artifact de Claude; esta versión es un proyecto
Vite + React normal, con el almacenamiento movido a **Firebase Firestore** en
lugar del `window.storage` propio de Claude. Todo lo demás (catálogo de
vinos, tarifa USA, clientes, Depletion Allowance, OCM...) funciona igual.

## 1. Crear el proyecto de Firebase

1. Ve a [console.firebase.google.com](https://console.firebase.google.com) → **Crear un proyecto**.
2. Dentro del proyecto, ve a **Compilación → Firestore Database → Crear base de datos**. Elige modo de producción y la región más cercana (p. ej. `eur3` para Europa).
3. Ve a **Compilación → Authentication → Comenzar** y activa el proveedor **Anónimo** (Sign-in method → Anonymous → Habilitar). La app se autentica de forma anónima solo para poder aplicar reglas de seguridad; no hay login real.
4. Ve a **Configuración del proyecto** (rueda dentada) → pestaña **Tus apps** → icono `</>` (Web) → registra una app (el nombre da igual, no hace falta Hosting de Firebase).
5. Copia el objeto `firebaseConfig` que te da — lo necesitas para el paso 3.

### Reglas de seguridad de Firestore

Por defecto Firestore en modo producción deniega todo. Ve a **Firestore Database → Reglas** y pon:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /bodega_kv/{docId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

Esto permite leer/escribir a cualquiera que esté autenticado (aunque sea de forma anónima). Es suficiente para un equipo pequeño usando la app desde el enlace de Netlify; si en el futuro quieres separar datos por usuario o restringir quién entra, dímelo y lo ajustamos (login real con email/Google en vez de anónimo).

## 2. Configurar el proyecto en local

```bash
npm install
cp .env.example .env
```

Abre `.env` y rellena los 6 valores con los del `firebaseConfig` que copiaste:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Prueba que funciona en local:

```bash
npm run dev
```

Se abre en `http://localhost:5173`. El `.env` nunca se sube a Git (está en `.gitignore`).

## 3. Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "Primera versión de la app de costes y promociones"
```

Crea un repositorio nuevo y vacío en [github.com/new](https://github.com/new) (sin README, sin licencia — ya los tienes aquí), y luego:

```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git branch -M main
git push -u origin main
```

## 4. Desplegar en Netlify

**Opción recomendada — conectado a GitHub (auto-deploy en cada push):**

1. Entra en [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
2. Elige GitHub y autoriza el repo que acabas de crear.
3. Build command: `npm run build` · Publish directory: `dist` (ya viene definido en `netlify.toml`, Netlify lo detecta solo).
4. Antes de darle a "Deploy", ve a **Site settings → Environment variables** y añade las mismas 6 variables `VITE_FIREBASE_...` que pusiste en tu `.env` local (Netlify no lee tu `.env`, hay que repetirlas ahí).
5. Deploy site. A partir de ahora, cada `git push` a `main` despliega solo.

**Opción rápida — sin GitHub, solo para probar:**

```bash
npm run build
```

Arrastra la carpeta `dist/` resultante a [app.netlify.com/drop](https://app.netlify.com/drop). Ojo: con este método las variables de entorno hay que definirlas en Netlify igualmente (Site settings → Environment variables) y volver a construir/subir tras cambiarlas.

## Notas

- Todos los datos (añada activa por vino, promociones guardadas, tipo de cambio, márgenes mínimos, etc.) se guardan ahora en la colección `bodega_kv` de Firestore, no en el navegador — así se comparten entre quien use el enlace de Netlify, no solo en tu propio dispositivo.
- Si quieres que cada persona tenga sus propios datos en vez de compartirlos todos, o añadir un login real, dímelo y adapto `src/storage.js` y las reglas de Firestore.
- El catálogo de vinos, tarifa USA, clientes y tablas de Depletion Allowance están embebidos en `src/App.jsx` (son datos que me fuiste pasando). Para actualizarlos, hay que editar ese archivo y volver a hacer `git push`.
