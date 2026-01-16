# ETAPA 1: Builder - Instalar dependencias
FROM php:8.2-apache AS builder

RUN apt-get update && apt-get install -y \
    libmariadb-dev \
    default-mysql-client \
    git \
    unzip \
    curl \
    && docker-php-ext-install pdo pdo_mysql \
    && a2enmod rewrite \
    && a2enmod headers \
    && a2enmod expires \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Copiar SOLO composer.json
COPY composer.json ./

# Instalar dependencias SIN ejecutar scripts (evita el error de property_info)
RUN composer install --no-interaction --optimize-autoloader --no-scripts

# Copiar el código fuente
COPY --chown=www-data:www-data bin ./bin
COPY --chown=www-data:www-data config ./config
COPY --chown=www-data:www-data migrations ./migrations
COPY --chown=www-data:www-data public ./public
COPY --chown=www-data:www-data src ./src
COPY --chown=www-data:www-data .env* ./

# Crear directorios necesarios
RUN mkdir -p var/cache var/log && \
    chown -R www-data:www-data /var/www/html && \
    chmod -R 755 var/ public/

# ETAPA 2: Final
FROM php:8.2-apache

RUN apt-get update && apt-get install -y \
    libmariadb-dev \
    default-mysql-client \
    git \
    unzip \
    curl \
    && docker-php-ext-install pdo pdo_mysql \
    && a2enmod rewrite \
    && a2enmod headers \
    && a2enmod expires \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /var/www/html

# Copiar SOLO vendor/ primero desde builder
COPY --from=builder /var/www/html/vendor ./vendor

# Luego copiar el resto
COPY --from=builder /var/www/html/bin ./bin
COPY --from=builder /var/www/html/config ./config
COPY --from=builder /var/www/html/migrations ./migrations
COPY --from=builder /var/www/html/public ./public
COPY --from=builder /var/www/html/src ./src
COPY --from=builder /var/www/html/.env* ./
COPY --from=builder /var/www/html/composer.json ./

# Copiar configuración de Apache
COPY docker/apache-vhost.conf /etc/apache2/sites-available/000-default.conf

# Verificar que vendor existe
RUN ls -la /var/www/html/vendor/ | head -5 && echo "✓ vendor/ copiado exitosamente"

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD curl -f http://localhost/ || exit 1

EXPOSE 80
