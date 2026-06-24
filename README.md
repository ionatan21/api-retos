# API de retos familiares

API serverless para consultar preguntas y actividades por categoria y dificultad. Esta pensada para desplegarse en Vercel y consumirse desde un frontend academico.

## Estructura

- `api/questions.js`: lista preguntas y actividades con filtros.
- `api/categories.js`: resume categorias disponibles.
- `api/memory.js`: genera un reto de memoria automaticamente.
- `api/health.js`: endpoint simple para verificar que la API responde.
- `data/*.json`: banco de datos separado por categoria.
- `public/index.html`: pagina minima para que Vercel tenga una salida estatica.

## Endpoints

### Obtener categorias

```txt
GET /api/categories
```

### Obtener preguntas

```txt
GET /api/questions
GET /api/questions?category=math
GET /api/questions?category=math&difficulty=easy
GET /api/questions?category=general-culture&difficulty=intermediate&limit=5&random=true
```

Parametros:

- `category`: `math`, `general-culture`, `reading`, `creativity`, `family`.
- `difficulty`: `easy` o `intermediate`.
- `limit`: cantidad maxima de elementos.
- `random=true`: devuelve resultados mezclados.

### Generar reto de memoria

```txt
GET /api/memory
GET /api/memory?count=8&seconds=45
```

Parametros:

- `count`: cantidad de palabras, maximo 12.
- `seconds`: tiempo sugerido para memorizar, maximo 120.

## Ejemplo de consumo desde frontend

```js
const response = await fetch("https://tu-proyecto.vercel.app/api/questions?category=math&difficulty=easy&random=true&limit=10");
const result = await response.json();

console.log(result.data);
```

## Desarrollo local

```bash
npm install
npm run dev
```

Luego visita:

```txt
http://localhost:3000/api/questions
```

## Validar datos

```bash
npm run validate
```

## Despliegue en Vercel

1. Sube este repositorio a GitHub.
2. Importa el proyecto desde Vercel.
3. Usa la configuracion por defecto.
4. Despliega.

Vercel detecta la carpeta `api/` y publica cada archivo como una funcion serverless.
