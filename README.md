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
## Stack tecnológico
- Node.js (Express)
- Docker y Docker Compose
- Traefik
- PostgreSQL
