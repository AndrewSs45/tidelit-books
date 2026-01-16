# 📚 Tidelit Books - Prueba Técnica

Este repositorio contiene la solución a la prueba técnica para **Tidelit Unity S.A.S.**, integrando un ecosistema completo de gestión bibliográfica.

## 🛠️ Stack Tecnológico
* **Backend:** Symfony 6.2 (PHP 8.2) + Doctrine ORM.
* **Web:** Vue.js 3 (Vite) + Pinia.
* **Mobile:** React Native (Expo 50).
* **Infraestructura:** Docker & Docker Compose.
* **Editor:** VS Code.

## ⚠️ Estado del Proyecto y Errores Conocidos
Debido a la restricción de tiempo (24h), se priorizó la arquitectura y la documentación. Existen los siguientes puntos pendientes/errores:
1. **Error de Tipado en Mobile:** Algunos componentes de React Native presentan advertencias de tipos en las rutas de `expo-router`.
2. **Sincronización de Ratings:** El cálculo del promedio de estrellas se realiza en el servidor, pero falta implementar el refresco automático en la vista de lista tras crear una reseña.

## 🚀 Instalación Rápida
1. **Levantar contenedores:** `docker-compose up -d`
2. **Base de Datos:**
   ```bash
   docker-compose exec api php bin/console doctrine:migrations:migrate --no-interaction
   docker-compose exec api php bin/console doctrine:fixtures:load --no-interaction

##  🎞️ Video Presentación
https://drive.google.com/file/d/1GnfjdBZOB2NMkwSLqPNblHgXaOsAEP_F/view?usp=sharing
