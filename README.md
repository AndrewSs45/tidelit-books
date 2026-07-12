# Tidelit Books

![Badges placeholder](https://img.shields.io/badge/status-development-yellow)

## Stack Tecnológico

- **Backend:** Symfony 6.4 (PHP 8.2) + Doctrine ORM
- **Web:** Vue.js 3 (Vite) + Pinia
- **Mobile:** React Native (Expo 50)
- **Infraestructura:** Docker & Docker Compose

## Estado del Proyecto y Errores Conocidos

Debido a la restricción de tiempo (24h), se priorizó la arquitectura y la documentación. Existen los siguientes puntos pendientes/errores:

1. **Error de Tipado en Mobile:** Algunos componentes de React Native presentan advertencias de tipos en las rutas de `expo-router`.
2. **Sincronización de Ratings:** El cálculo del promedio de estrellas se realiza en el servidor, pero falta implementar el refresco automático en la vista de lista tras crear una reseña.

## Instalación Rápida

1. **Levantar contenedores:**
   ```bash
   docker-compose up -d
   ```

2. **Base de Datos:**
   ```bash
   docker-compose exec api php bin/console doctrine:migrations:migrate --no-interaction
   docker-compose exec api php bin/console doctrine:fixtures:load --no-interaction
   ```

## Docker Compose

El proyecto incluye un `docker-compose.yml` con tres servicios:

- **db:** MySQL 8.0 database
- **api:** Backend Symfony con Apache + PHP 8.2
- **frontend:** Frontend web construido con Vite y servido via Nginx

Para iniciar todos los servicios:

```bash
docker-compose up -d --build
```

## Video Presentación

https://drive.google.com/file/d/1GnfjdBZOB2NMkwSLqPNblHgXaOsAEP_F/view?usp=sharing
