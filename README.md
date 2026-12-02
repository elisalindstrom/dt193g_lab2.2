# DT193G Laboration 2.2
Webbtjänst som hanterar böcker. Byggt med Fastify och Mongoose. Som databas används MongoDB Atlas.

## Installation
Efter nedklonat repository kör kommando npm install för installation av nödvändiga npm paket. Server startas med kommandot npm run dev. Se filen .env.sample för exempel på miljövariabel som krävs.

## Länk till publicerad webbtjänst
Det kan ta upp till 50 sek för webbtjänsten att komma igång vid första anrop.
https://dt193g-lab2-2-l3es.onrender.com/books

## Användning
| Metod | Ändpunkt | Beskrivning |
| ----- | -------- | ----------- |
| GET | /books | Hämta böcker |
| GET | /books/:id | Hämta en bok |
| POST | /books | Lägg till en bok |
| PUT | /books/:id | Ändra en bok |
| DELETE | /books/:id | Ta bort en bok |

En bok läggs till enligt följande format:
```json
{
  "title": "A Court of Splintered Harmony",
  "author": "Sarah J. Maas",
  "releaseYear": 2026,
  "completed": true
}
```
Av Elisa L. 2026