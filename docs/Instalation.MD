### 3.(Guía Profesional Post-Clonación)
Pasos claros para que el evaluador no tenga problemas al correr tu código.


# 🛠️ Guía de Configuración

Siga estos pasos exactamente para desplegar el entorno de evaluación.

## Requisitos
* Docker Desktop (Asegúrese de que esté iniciado).
* Visual Studio Code.
* Node.js v18+.

## Pasos Iniciales
1.  **Clonar y entrar:**
    ```bash
    git clone [URL_DEL_REPO]
    cd tidelit-books
    ```

2.  **Preparar Backend (Docker):**
    El contenedor de la API instalará automáticamente las dependencias de Composer al iniciar.
    ```bash
    docker-compose up -d
    ```

3.  **Migraciones y Datos de Prueba:**
    Este comando cargará los 3 libros y 6 reseñas mínimos solicitados:
    ```bash
    docker-compose exec api php bin/console doctrine:migrations:migrate --no-interaction
    docker-compose exec api php bin/console doctrine:fixtures:load --no-interaction
    ```

## Ejecución de Frontends
Abra dos terminales en VS Code:

### Terminal 1 (Web)
```bash
cd frontend-web; npm install; npm run dev
URL: http://localhost:5173

## Terminal 2 (Mobile)
Bash

cd frontend-mobile; npm install; npx expo start