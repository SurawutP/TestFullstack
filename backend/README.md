# Backend Setup Instructions

## Installation

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm run dev
```

Server will run on http://localhost:3001

## API Endpoints

### GET /api/registrations
Get all registrations with optional filters:
- `search` - Search by name or email
- `limit` - Number of results (default: 100)
- `offset` - Pagination offset (default: 0)

### GET /api/stats
Get dashboard statistics (total registrants, fan zone usage)

### POST /api/registrations
Create new registration:
```json
{
  "firstName": "ชื่อ",
  "lastName": "นามสกุล",
  "email": "email@example.com",
  "phone": "09xxxxxxxx",
  "starChoice": "Daou",
  "agreed": true
}
```

### PUT /api/registrations/:id
Update registration status:
```json
{
  "status": "confirmed",
  "emailSent": true
}
```

### DELETE /api/registrations/:id
Delete a registration

## Database

SQLite database is stored in `database.db` file automatically.
