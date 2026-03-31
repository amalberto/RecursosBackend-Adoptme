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

## Docker

### Levantar API + MongoDB con Docker Compose

```bash
docker compose up --build
```

La API queda disponible en:

- `http://localhost:8080`

MongoDB queda disponible en:

- `mongodb://localhost:27017`

### Correr tests de integración con Docker Compose

Los tests usan Mocha + Supertest + Chai y requieren MongoDB. Se ejecutan en un servicio separado con `--profile test`:

```bash
docker compose --profile test run --rm test
```

Esto levanta MongoDB, espera que esté listo y luego corre `npm test` dentro del contenedor.

### Detener contenedores

```bash
docker compose down
```

### Reconstruir la imagen tras cambios

Cuando modifiques código o dependencias y quieras reflejarlo en la imagen:

```bash
docker compose up --build
```

Si quieres reconstruir sin usar cache:

```bash
docker compose build --no-cache
docker compose up
```

### Flujo para subir imagen a Docker Hub

1. Iniciar sesión en Docker Hub:

```bash
docker login
```

2. Construir imagen local (reemplazar `TU_USUARIO`):

```bash
docker build -t TU_USUARIO/adoptme-api:1.0.0 .
```

3. Subir la imagen:

```bash
docker push TU_USUARIO/adoptme-api:1.0.0
```

4. Opcional: marcar también como `latest`:

```bash
docker tag TU_USUARIO/adoptme-api:1.0.0 TU_USUARIO/adoptme-api:latest
docker push TU_USUARIO/adoptme-api:latest
```

### Imagen publicada en Docker Hub

- https://hub.docker.com/r/amalberto/adoptme-api

## Swagger

La documentación interactiva de la API está disponible en:

- `http://localhost:8080/api/docs`

Se documentan los endpoints de:

- Users
- Sessions
- Pets
- Adoptions
- Mocks

## Artillery

Se incluye escenario base de carga en `test/artillery/pets-load.yml` para endpoints de pets.

### Ejecutar prueba de carga

```bash
npm run load:test
```

### Generar reporte JSON

```bash
npm run load:report
```

### Generar reporte HTML (desde el JSON)

```bash
npm run load:html
```
