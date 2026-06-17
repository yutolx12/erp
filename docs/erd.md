```mermaid
erDiagram
    USER ||--o{ USERROLE : has
    ROLE ||--o{ USERROLE : assigned_to
    USER ||--o{ REFRESHTOKEN : issues
    RAWMATERIAL ||--o{ MATERIALTRANSACTION : has
    PRODUCT ||--o{ PRODUCTSTOCKMOVEMENT : has
    PRODUCT ||--o{ PRODUCTIONORDER : target
    PRODUCTIONORDER ||--o{ PRODUCTIONRESULT : produces
    PRODUCT ||--o{ SHIPMENT : shipped
    AUDITLOG }o--|| USER : by

    USER {
      string id
      string email
    }
    ROLE {
      string id
      string name
    }
    RAWMATERIAL {
      string id
      string code
      string name
    }
    PRODUCT {
      string id
      string code
      string name
    }
    PRODUCTIONORDER {
      string id
      string orderNumber
    }
```
