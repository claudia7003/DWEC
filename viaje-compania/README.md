# ⛰️ P3 · El viaje de la Compañía: la Compañía se forma · kit de inicio

Esta carpeta es tu proyecto de la Práctica 3 de DWEC. Ya está todo montado y funcionando: React, Vite, ESLint,
Prettier y las librerías que usarás (Zod y React Hook Form), en un contenedor de Docker. En tu ordenador no se instala
nada.

Lo que falta es el juego: eso lo escribes tú, siguiendo el enunciado, del A1 al A7 y la armería (A★), con lo de la
UD7, la UD8, la UD9 y la UD10.

## Arrancar

Abre una terminal **dentro de esta carpeta** (`viaje-compania/`):

```bash
docker compose run --rm web npm install   # solo la primera vez (con internet): descarga las librerías
docker compose up                          # enciende el juego (Ctrl+C para apagarlo)
```

Tu juego está en <http://localhost:5173>. Se pone al día solo cada vez que guardas.

## Qué hay aquí

```text
viaje-compania/
├── src/
│   ├── App.jsx            ✍️ aquí empiezas en el A1
│   ├── componentes/       ✍️ aquí irán tus componentes (está vacía)
│   ├── hooks/
│   │   └── useCompania.js ✍️ tu hook propio (A3 y A7), un esqueleto para completar
│   ├── esquemas.js        ✍️ las reglas de los formularios con Zod (A4, A5 y A★), a medio escribir
│   ├── dados/             piezas que ya vienen hechas: el marco, la barra de vigor y el contador 🖌 (no se tocan)
│   ├── datos.js           los caminantes, las razas, las etapas y la armería (no se toca)
│   ├── main.jsx           enciende App dentro de la página
│   └── estilos.css        el aspecto de pergamino y cuero (no hace falta tocarlo)
├── PRUEBAS.md             ✍️ plantilla para el A7
├── compose.yaml           el contenedor del juego (web)
├── package.json           las librerías y los atajos (npm run …)
├── vite.config.js         Vite: el puerto y que vea los cambios
├── eslint.config.js       las reglas de calidad
└── docker/como-tu.mjs     hace que los ficheros que se crean sean tuyos (no se toca)
```

## Las órdenes de cada día

| Orden | Para qué |
|---|---|
| `docker compose up` | Encender el juego |
| `docker compose run --rm web npm run lint` | ESLint: los errores de calidad |
| `docker compose run --rm web npm run formato` | Prettier: deja el código bien formateado |
| `docker compose run --rm web npm install` | Si clonas el repositorio en otro ordenador |

Todo lo demás (qué hacer, en qué orden y cómo comprobarlo) está en el enunciado de la práctica.
