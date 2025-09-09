# AI Health Assistant Configuration

## Environment Variables
Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-in-production-2024
DB_PATH=./health_assistant.db
BCRYPT_ROUNDS=10
SESSION_TIMEOUT=86400000
CORS_ORIGIN=http://localhost:3000
LOG_LEVEL=info
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

## Database Configuration
The application uses SQLite database with the following tables:
- users: User accounts and profiles
- health_records: Health measurements and data
- medications: Medication information
- symptoms: Symptom tracking
- appointments: Medical appointments

## Security Settings
- Password hashing with bcryptjs (10 rounds)
- JWT token expiration: 24 hours
- CORS enabled for localhost:3000
- Rate limiting: 100 requests per 15 minutes

## Feature Flags
- AI Analysis: Enabled
- Email Notifications: Disabled
- Push Notifications: Disabled
- Data Export: Enabled

## API Rate Limits
- General API: 100 requests per 15 minutes
- Authentication: 10 requests per 15 minutes
- Health Analysis: 20 requests per 15 minutes
