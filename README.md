# Node Express User API

A simple Express.js API that returns user details with full CRUD operations.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Get all users
```
GET /api/users
```
Returns all users in the database.

### Get user by ID
```
GET /api/users/:id
```
Returns a specific user by their ID.

Example: `GET /api/users/1`

### Create a new user
```
POST /api/users
```
Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-0101"
}
```

### Update user
```
PUT /api/users/:id
```
Body (partial update):
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

### Delete user
```
DELETE /api/users/:id
```

## Example Usage

```bash
# Get all users
curl http://localhost:3000/api/users

# Get user with ID 1
curl http://localhost:3000/api/users/1

# Create a new user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","phone":"555-0105"}'

# Update user with ID 1
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name"}'

# Delete user with ID 1
curl -X DELETE http://localhost:3000/api/users/1
```
