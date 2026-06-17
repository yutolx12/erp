# API Endpoint List (v1)

Auth
- `POST /api/v1/auth/register` : Register (ADMIN)
- `POST /api/v1/auth/login` : Login
- `POST /api/v1/auth/refresh` : Refresh token
- `POST /api/v1/auth/logout` : Logout
- `GET /api/v1/auth/me` : Get profile

Users
- `GET /api/v1/users` : List users (ADMIN, MANAGER)
- `GET /api/v1/users/:id` : Get user
- `POST /api/v1/users` : Create user (ADMIN)
- `PATCH /api/v1/users/:id` : Update user
- `DELETE /api/v1/users/:id` : Soft delete user (ADMIN)

Employees
- `GET /api/v1/employees` : List employees
- `POST /api/v1/employees` : Create employee (ADMIN)

Materials
- `GET /api/v1/materials` : List materials
- `POST /api/v1/materials` : Create material (ADMIN)
- `POST /api/v1/materials/:id/transactions` : Record transaction

Production
- `POST /api/v1/production` : Create production order
- `GET /api/v1/production` : List orders
- `PATCH /api/v1/production/:id/status` : Update status
- `POST /api/v1/production/:id/result` : Record result

Products
- `GET /api/v1/products`
- `POST /api/v1/products`

Reports
- `GET /api/v1/reports/inventory`
- `GET /api/v1/reports/production`
