# Imagen oficial con PHP 8.3 y servidor Apache
FROM php:8.3-apache

# Instalar la extension pdo_pgsql para conectar a PostgreSQL (Neon)
RUN apt-get update \
    && apt-get install -y libpq-dev \
    && docker-php-ext-install pdo_pgsql pgsql \
    && rm -rf /var/lib/apt/lists/*

# Copiar la pagina al directorio que sirve Apache
COPY index.php /var/www/html/

# Render asigna el puerto por la variable $PORT.
# Apache debe escuchar en ese puerto (por defecto 80 en local).
CMD ["bash", "-c", "sed -i \"s/Listen 80/Listen ${PORT:-80}/\" /etc/apache2/ports.conf && sed -i \"s/:80>/:${PORT:-80}>/\" /etc/apache2/sites-available/000-default.conf && apache2-foreground"]
