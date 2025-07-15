# 📦 Backup y Restauración de Base de Datos PostgreSQL en Docker

Este documento explica cómo exportar (hacer backup) e importar (restaurar) una base de datos PostgreSQL que corre dentro de un contenedor Docker.

## 🧰 Exportar (Backup) la base de datos a un archivo `.sql`

### Comando general:

```bash
docker exec -t <nombre_contenedor> pg_dump -U <usuario> -d <nombre_bd> > nombre_backup.sql
```

## 📥 Importar (Restaurar) una base de datos desde un archivo `.sql`

### Comando general:

```bash
# Paso 1: Crear la base de datos destino (si no existe)
docker exec -it <nombre_contenedor> psql -U <usuario> -c "CREATE DATABASE <nombre_nueva_bd>;"

# Paso 2: Copiar el archivo .sql al contenedor
docker cp <archivo_backup>.sql <nombre_contenedor>:/<archivo_backup>.sql

# Paso 3: Ejecutar el script SQL dentro del contenedor
docker exec -it <nombre_contenedor> psql -U <usuario> -d <nombre_nueva_bd> -f /<archivo_backup>.sql
