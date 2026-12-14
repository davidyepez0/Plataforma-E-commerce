# Plataforma E-commerce
API escalable para plataforma de E-commerce utilizando arquitectura de microservicios y Docker. La plataforma contempla varios aspectos de una tienda en línea, como la gestión del catálogo de productos, la autenticación de usuarios, el carrito de compras, el procesamiento de pagos y la gestión de pedidos.
## Arquitectura
- Todas las peticiones entran a través de una puerta única, el puerto 80 de Traefik, donde cada microservicio usa un prefijo para distinguirlo, por ejemplo en el caso del microservicio de los usuarios se usa /api/users y para el catalogo se usa /api/catalog.
- Cada microservicio tiene su propia base de datos.
- Todo se comunica a través de la red interna "backend" de Docker.
```mermaid
flowchart LR
    A[Cliente] --> B["Traefik (:80)"]
    B -->|"/api/users"| C["user-service (:3000)"]
    B -->|"/api/catalog"| D["catalog-service (:3001)"]
    C --> E[("user-service-db (:5432)")]
    D --> F[("catalog-service-db (:5432)")]

```
## Requisitos e instalacion
- Antes de usar el código debe tener instaladas las siguientes herramientas: Docker, Docker Compose, herramienta de pruebas de API y Git.
- Copiar .env.example a un archivo nuevo llamado .env y reemplazar las variables de entorno que usara.
- Debe usar el siguiente comando para construir y levantar los contenedores: `docker compose up -d --build`.
- El usuario administrador llamado "Admin" en la base de datos se crea automaticamente al iniciar el archivo docker-compose y sus credenciales se configuran desde el archivo .env.
## Endpoints disponibles

| Método | Ruta | Autenticación / Rol requerido | Descripción |
| :--- | :--- | :--- | :--- |
| POST | `/api/users/register` | Pública | Registro de usuarios |
| POST | `/api/users/login` | Pública | Inicio de sesión de usuarios |
| GET | `/api/users/me` | JWT | Retorna el perfil del usuario |
| PUT | `/api/users/me` | JWT | Actualiza nombre del usuario |
| GET | `/api/catalog/products` | Pública | Lista productos (con paginación y filtro por categoría) |
| GET | `/api/catalog/products/:id` | Pública | Detalle de un producto |
| POST | `/api/catalog/products` | JWT + Admin | Crea producto |
| PUT | `/api/catalog/products/:id` | JWT + Admin | Edita producto |
| DELETE | `/api/catalog/products/:id` | JWT + Admin | Elimina producto |
| PATCH | `/api/catalog/products/:id/stock` | JWT + Admin | Ajusta inventario |
| GET | `/api/catalog/categories` | Pública | Lista categorías |
| POST | `/api/catalog/categories` | JWT + Admin | Crea categoría |

Nota: en el endpoint que lista los productos con paginación y filtro, los parámetros son: `page, limit y category`, por defecto `page` es 1, `limit` es 10 y `category` es null.

## Stack tecnológico
- Node.js (Express)
- Docker y Docker Compose
- Traefik
- PostgreSQL
