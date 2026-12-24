# Travelcraft

Juego familiar con estética de bloques: pintas un personaje, le pones complementos, viajas por el mundo con un globo de cubos y consigues selfies con monumentos acertando preguntas de geografía e historia.

## Estructura

| Ruta | Qué es |
| --- | --- |
| `public/index.html` | Página y estilos |
| `public/js/cargar.js` | Trae las preguntas y arranca el juego |
| `public/js/juego.js` | El juego (three.js) |
| `public/js/monumentos.js` | Monumentos hechos con cubos, uno por código de país |
| `public/datos/preguntas.json` | Textos y preguntas; se cargan en Neon y sirven de copia si la base falla |
| `api/preguntas.js` | Función de Vercel que lee Neon |
| `db/schema.sql` | Tablas `paises` y `preguntas` |
| `scripts/sembrar.mjs` | Crea las tablas y carga los datos |

## Base de datos

La base de Neon está conectada al proyecto de Vercel, que define `DATABASE_URL`. En cada despliegue se crean las tablas si faltan y, solo si no hay países, se cargan los datos de `preguntas.json`.

Para volver a cargarlos a mano: `npm install`, crea `.env.local` con `DATABASE_URL` (cópiala de Neon) y ejecuta `npm run db:sembrar`.

Sin `DATABASE_URL` el juego funciona con la copia incluida. La cabecera `X-Origen` de `/api/preguntas` dice de dónde salen los datos (`neon` o `copia`). Los cambios en la base tardan unos 5 minutos en verse por la caché.

Volver a sembrar sobrescribe los textos y las respuestas con los de `preguntas.json`.

## Añadir un país

Una fila en `paises`, al menos una pregunta por nivel (0 fácil, 1 media, 2 difícil) y su monumento en `monumentos.js` con el mismo código. Sin monumento, el país no entra en el sorteo.

## Progreso

De momento no se guarda: la colección de fotos dura lo que dura la partida. Los colores y complementos se recuerdan solo en el navegador. La cuenta y el guardado llegarán con GameHub; el punto de enganche está en `juego.js` (`st.col` y `guardar`).
