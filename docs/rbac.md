# RBAC Matrix

Roles: ADMIN, MANAGER, STAFF

 - Menu Access
   - ADMIN: All
   - MANAGER: Dashboard, Employees, Production, Inventory, Reports (view)
   - STAFF: Own Profile, Assigned Production, Inventory View & Usage

 - API Access (examples)
   - `POST /api/v1/auth/login`: All
   - `GET /api/v1/users`: ADMIN, MANAGER
   - `POST /api/v1/users`: ADMIN
   - `GET /api/v1/employees`: ADMIN, MANAGER
   - `POST /api/v1/employees`: ADMIN
   - `POST /api/v1/production`: ADMIN
   - `PATCH /api/v1/production/:id/progress`: STAFF, ADMIN
