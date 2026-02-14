# Real Estate Website - Backend API

## Production-ready Node.js Backend with Admin Panel

### Tech Stack
- Node.js & Express.js
- MongoDB with Mongoose ODM
- Session-based Authentication (express-session)
- bcrypt for password hashing
- CORS enabled

---

## Project Structure

```
Server/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── adminController.js     # Admin login/logout logic
│   └── contentController.js   # Content CRUD operations
├── middleware/
│   ├── auth.js               # Authentication middleware
│   └── errorHandler.js       # Global error handler
├── models/
│   ├── Admin.js              # Admin user schema
│   └── WebsiteContent.js     # Website content schema
├── routes/
│   ├── adminRoutes.js        # Admin routes
│   └── contentRoutes.js      # Public content routes
├── scripts/
│   └── seed.js               # Database seeding script
├── .env.example              # Environment variables template
├── .gitignore
├── package.json
├── server.js                 # Main application entry
└── README.md
```

---

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/real-estate-db
SESSION_SECRET=your-super-secret-session-key
CLIENT_URL=http://localhost:3000
```

### 3. Seed Database
Run the seed script to create admin user and sample content:

```bash
npm run seed
```

**Default Admin Credentials:**
- Email: `admin@gmail.com`
- Password: `1234`

### 4. Start Server

**Development Mode:**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

Server will run on `http://localhost:5000`

---

## API Endpoints

### Public Routes

#### Get Website Content
```
GET /api/content
```

**Response:**
```json
{
  "success": true,
  "data": {
    "heroTitle": "Welcome to Luxury Living",
    "heroSubtitle": "Your Dream Home Awaits",
    "projectOverview": "...",
    "nearbyConnectivity": "...",
    "amenities": ["Swimming Pool", "Gym", "..."],
    "aboutUs": "...",
    "constructionUpdates": [
      {
        "title": "Foundation Work",
        "status": "Completed"
      }
    ],
    "faqs": [
      {
        "question": "What is the possession date?",
        "answer": "..."
      }
    ]
  }
}
```

---

### Admin Routes (Protected)

#### Admin Login
```
POST /api/admin/login
```

**Request Body:**
```json
{
  "email": "admin@gmail.com",
  "password": "1234"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "admin": {
    "id": "...",
    "email": "admin@gmail.com",
    "role": "admin"
  }
}
```

#### Admin Logout
```
POST /api/admin/logout
```

**Headers:** Session Cookie Required

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

#### Update Website Content
```
PUT /api/admin/content
```

**Headers:** Session Cookie Required

**Request Body:** (All fields optional)
```json
{
  "heroTitle": "New Title",
  "heroSubtitle": "New Subtitle",
  "projectOverview": "Updated overview...",
  "nearbyConnectivity": "Updated connectivity...",
  "amenities": ["Pool", "Gym", "Garden"],
  "aboutUs": "Updated about us...",
  "constructionUpdates": [
    {
      "title": "Phase 1",
      "status": "Completed"
    }
  ],
  "faqs": [
    {
      "question": "Question here?",
      "answer": "Answer here"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Content updated successfully",
  "data": { /* updated content */ }
}
```

---

## Testing with Postman

### 1. Import Environment Variables
Create a Postman environment with:
- `base_url`: `http://localhost:5000`

### 2. Test Public Route

**Get Content:**
- Method: `GET`
- URL: `{{base_url}}/api/content`
- No authentication required

### 3. Test Admin Routes

**Step 1: Admin Login**
- Method: `POST`
- URL: `{{base_url}}/api/admin/login`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "email": "admin@gmail.com",
  "password": "1234"
}
```
- **Important:** Enable "Send cookies" in Postman settings

**Step 2: Update Content**
- Method: `PUT`
- URL: `{{base_url}}/api/admin/content`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "heroTitle": "Updated Premium Living",
  "amenities": ["Swimming Pool", "Gym", "Garden", "Clubhouse"]
}
```
- Session cookie will be sent automatically

**Step 3: Logout**
- Method: `POST`
- URL: `{{base_url}}/api/admin/logout`
- Session cookie required (automatic)

---

## Database Schema

### Admin Model
```javascript
{
  email: String (unique, required),
  password: String (hashed, required),
  role: String (default: 'admin'),
  timestamps: true
}
```

### WebsiteContent Model
```javascript
{
  heroTitle: String (required),
  heroSubtitle: String (required),
  projectOverview: String (required),
  nearbyConnectivity: String (required),
  amenities: [String],
  aboutUs: String (required),
  constructionUpdates: [
    {
      title: String (required),
      status: String (required)
    }
  ],
  faqs: [
    {
      question: String (required),
      answer: String (required)
    }
  ],
  timestamps: true
}
```

---

## Security Features

✅ Password hashing with bcrypt (10 rounds)  
✅ Session-based authentication  
✅ MongoDB session store (persistent sessions)  
✅ HTTP-only cookies  
✅ CORS protection  
✅ Protected admin routes  
✅ Input validation  
✅ Error handling middleware  

---

## Important Notes

1. **Session Management**: Sessions are stored in MongoDB for persistence across server restarts

2. **Password Security**: Passwords are automatically hashed before saving using bcrypt

3. **CORS**: Configure `CLIENT_URL` in `.env` for your frontend application

4. **Production Deployment**: 
   - Set `NODE_ENV=production`
   - Use strong `SESSION_SECRET`
   - Enable HTTPS
   - Use secure MongoDB connection string

5. **Cookie Settings**: In production, cookies are secure (HTTPS only)

---

## Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "Error description"
}
```

Common status codes:
- `200` - Success
- `400` - Bad Request / Validation Error
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

---

## Development Tips

- Use `npm run dev` with nodemon for auto-restart
- Check MongoDB connection before testing
- Use Postman collections for organized API testing
- Monitor console logs for errors
- Run `npm run seed` to reset database with fresh data

---

## Support

For issues or questions, check:
1. MongoDB is running
2. Environment variables are set correctly
3. Dependencies are installed
4. Port 5000 is not in use

---

**Built with ❤️ following production-ready practices**
