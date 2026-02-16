# Adoptme API — Entrega N°1

## Endpoints de Mocks

| Método | Ruta                          | Descripción                                  |
|--------|-------------------------------|----------------------------------------------|
| GET    | `/api/mocks/mockingpets`      | Genera 50 pets mock (no persiste)            |
| GET    | `/api/mocks/mockingusers`     | Genera 50 users mock (no persiste). Acepta query param `?count=N` |
| POST   | `/api/mocks/generateData`     | Genera e inserta users/pets en MongoDB       |

### GET /api/mocks/mockingpets

Genera 50 mascotas mock (no se persisten en la base de datos).

**Response:**

```json
{ "status": "success", "payload": [ ...50 pets ] }
```

### GET /api/mocks/mockingusers

Genera users mock (default 50, configurable con `?count=N`). No se persisten.

**Response:**

```json
{ "status": "success", "payload": [ ...50 users ] }
```

### POST /api/mocks/generateData

Genera e inserta users y pets en MongoDB.

**Body:**

```json
{ "users": 5, "pets": 10 }
```

**Response:**

```json
{ "status": "success", "payload": { "insertedUsers": 5, "insertedPets": 10 } }
```

## Cómo levantar

```bash
npm install
cp .env.example .env   # completar MONGO_URL con tu conexión
npm start
```
