# Para mi familia — "Gracias por estar"

Landing page en Astro + TypeScript con tema andino/serrano, dedicada
a tíos, primos, abuelos y familia en general (sin nombres específicos,
para que sirva para toda la familia).

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abre `http://localhost:4321`.

Para generar la versión final:

```bash
npm run build
```

## La música

La página empieza con una portada: hay que tocar "Entrar" para que
suene la canción. Después de entrar aparece un botón flotante para
pausar/reanudar.

Dos canciones recomendadas (lee también `public/audio/familia/LEEME.txt`):

1. **"Cholo Soy y No Me Compadezcas" — Luis Abanto Morales**
   (vals/huayno, himno de identidad y orgullo serrano — la dejamos
   puesta de referencia en el pie de página)
2. **"Ámbar" — Los Shapis**
   (huayno-chicha festivo, clásico en reuniones familiares)

Elige la que más sienta tu familia, descárgala y guárdala como:

```
public/audio/familia/cancion.mp3
```

Si eliges la opción 2, cambia el texto de créditos al final
(busca `data-song-name` en `src/pages/index.astro`).

## Qué tiene de especial el diseño

- Una chakana (cruz andina) que se dibuja sola en el hero
- Confeti tipo papel picado cayendo de fondo
- Bordes en zigzag inspirados en textiles andinos
- Categorías genéricas: tíos y tías, primos y primas, abuelos y
  abuelas, toda la familia — sin necesidad de poner nombres
- Paleta terracota, turquesa andino y ocre; tipografía Fraunces + Baloo 2

## Personalización

Todo el texto está en `src/pages/index.astro`. Busca los arreglos
`groups` y `qualities` al inicio del archivo si quieres ajustar los
mensajes.
