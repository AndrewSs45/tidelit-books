```mermaid
graph LR
    subgraph "Clientes"
        V[Vue 3 Web]
        RN[React Native App]
    end
    
    subgraph "API Symfony"
        C[Controllers] --> S[Application Services]
        S --> R[Repositories]
    end
    
    V -->|Axios JSON| C
    RN -->|Axios JSON| C
    R --> DB[(MySQL 8.0)]
```