# AppsInvo Backend API - Assignment

Modern **Node.js** backend API built with **ES6 Modules**, **Joi Validation**, and **Functional Programming** patterns for user management, geolocation services, and day-wise user filtering.

## 🚀 Features

- ✅ **ES6 Modules** - Modern import/export syntax
- ✅ **Joi Validation** - Type-safe schema validation
- ✅ **Functional Programming** - Pure functions, no classes
- ✅ **JWT Authentication** - Secure token-based authentication
- ✅ **Password Encryption** - bcryptjs with 12 salt rounds
- ✅ **Geolocation Services** - Haversine distance calculation
- ✅ **Day-wise Filtering** - Optimized aggregation pipeline
- ✅ **Security Best Practices** - Helmet, CORS, rate limiting
- ✅ **Optimized for Scale** - Single query status toggle for 1 crore users

<!-- ## 📁 Project Structure -->

## 🛠️ Installation & Setup

### Prerequisites

- **Node.js** >= 18.0.0
- **MongoDB** >= 5.0
- **npm**

### Step 1: Clone the Repository

```bash
git clone https://github.com/sushilkrg/appsinvo-backend-assignment
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment

Create a `.env` file in the root directory:

Edit `.env` with your configuration:

```env
NODE_ENV=development
PORT=8000
MONGODB_URI=mongodb://localhost:27017/appsinvo_assignment_db
JWT_SECRET=jyour_jwt_secret
JWT_EXPIRE=30d
```

### Step 5: Start the Server

**Development mode (with auto-reload):**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

## 📡 API Endpoints

### Base URL

```
http://localhost:8000
```

### Public Endpoints

| Method | Endpoint            | Description     |
| ------ | ------------------- | --------------- |
| GET    | `/`                 | API information |
| POST   | `/create`           | Create new user |

### Protected Endpoints (Requires JWT Token)

| Method | Endpoint                   | Description             |
| ------ | -------------------------- | ----------------------- |
| PUT    | `/api/v1/users/change-status` | Toggle all users status |
| POST   | `/api/v1/users/get-distance`  | Calculate distance      |
| GET    | `/api/v1/users/listing`       | Get users by day        |

### Option 2: Manual Setup in Postman

#### Step 1: Create Environment

1. Click **Environments** (left sidebar)
2. Click **+** to create new
3. Name: `AppsInvo Local`
4. Add variables:

| Variable    | Initial Value           | Current Value           |
| ----------- | ----------------------- | ----------------------- |
| `baseUrl`   | `http://localhost:8000` | `http://localhost:8000` |
| `authToken` | (leave empty)           | (auto-filled)           |

5. **Save** and select the environment

#### Step 2: Test the API

Follow this testing order:

### 1️⃣ Create User (Get Token)

**Request:**

```
POST {{baseUrl}}/api/v1/users/create
Content-Type: application/json
```

**Body:**

```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "password123",
  "address": "123 Main Street, New Delhi, India",
  "latitude": 28.7041,
  "longitude": 77.1025
}
```

**Response:**

```json
{
  "status_code": "200",
  "message": "User created successfully",
  "data": {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "address": "123 Main Street, New Delhi, India",
    "latitude": 28.7041,
    "longitude": 77.1025,
    "status": "active",
    "registered_at": "2025-12-26T13:21:00.000Z",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**📋 Copy the token and save it to `{{authToken}}` variable!**

### 2️⃣ Change Users Status (Protected)

**Request:**

```
PUT {{baseUrl}}/api/v1/users/change-status
Authorization: Bearer {{authToken}}
```

**Response:**

```json
{
  "status_code": "200",
  "message": "All users status changed successfully"
}
```

### 3️⃣ Get Distance (Protected)

**Request:**

```
POST {{baseUrl}}/api/v1/users/get-distance
Authorization: Bearer {{authToken}}
Content-Type: application/json
```

**Body:**

```json
{
  "destination_latitude": 28.6129,
  "destination_longitude": 77.2295
}
```

**Response:**

```json
{
  "status_code": "200",
  "message": "Distance calculated successfully",
  "data": {
    "distance": "11.23km"
  }
}
```

### 4️⃣ Get User Listing (Protected)

**Request:**

```
GET {{baseUrl}}/api/v1/users/listing?week_number=0,1,2
Authorization: Bearer {{authToken}}
```

**Query Parameters:**

- `week_number`: Comma-separated day numbers (0=Sunday, 1=Monday, etc.)

**Response:**

```json
{
  "status_code": "200",
  "message": "Users retrieved successfully",
  "data": {
    "sunday": [
      {
        "name": "Alice Smith",
        "email": "alice@example.com"
      }
    ],
    "monday": [
      {
        "name": "John Doe",
        "email": "john.doe@example.com"
      }
    ],
    "tuesday": []
  }
}
```

## 📅 Day Number Reference

| Day Number | Day Name  |
| ---------- | --------- |
| 0          | Sunday    |
| 1          | Monday    |
| 2          | Tuesday   |
| 3          | Wednesday |
| 4          | Thursday  |
| 5          | Friday    |
| 6          | Saturday  |

**Examples:**

- Weekdays: `week_number=1,2,3,4,5`
- Weekend: `week_number=0,6`
- All days: `week_number=0,1,2,3,4,5,6`

## 🔒 Security Features

### 1. Password Encryption

- **bcryptjs** with 12 salt rounds
- Passwords never stored in plain text
- Automatic hashing on user creation

### 2. JWT Authentication

- Token-based authentication
- 30-day expiration (configurable)
- Token includes user ID and coordinates

### 3. Input Validation

- **Zod** schema validation
- Type checking and sanitization
- Custom error messages

## 📝 Assignment Requirements Checklist

- ✅ **Create User API** with password encryption
- ✅ **Change Status API** - Toggle all users (optimized for 1 crore users)
- ✅ **Get Distance API** - Haversine formula implementation
- ✅ **Get User Listing API** - Filter by day of week
- ✅ **JWT Authentication** for protected routes
- ✅ **Input Validation** with Joi
- ✅ **MongoDB Database** with optimized queries
- ✅ **ES6 Modules** and functional programming
- ✅ **Security Best Practices**

## 📄 License

MIT

## 👨‍💻 Author

Sushil Kumar

## 🙏 Acknowledgments

Built as part of AppsInvo Backend Developer Assignment.

---

**Need help?** Create an issue.

**Happy Coding! 🚀**
