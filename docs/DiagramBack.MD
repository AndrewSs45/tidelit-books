### 2.(Diagramas de Clases y Front)
Aquí incluimos el diagrama de clases que pide el modelado de Doctrine y el flujo de los Frontends.

# 📐 Arquitectura y Modelado

## 1. Diagrama de Clases (Dominio/Backend)
Modelado de la relación 1:N entre Libros y Reseñas según los requerimientos de la prueba.

```mermaid
classDiagram
    class Book {
        +int id
        +string title
        +string author
        +ISBN isbn
        +int year
        +Collection reviews
    }
    class Review {
        +int id
        +Rating stars
        +string comment
        +DateTime createdAt
        +Book book
    }
    Book "1" --> "*" Review : tiene

```