# 🔐 Authentication Service (Node.js + Prisma + JWT)

A secure and scalable **Authentication Service** built with **Node.js**, **Express**, **Prisma**, and **PostgreSQL**.
It supports user registration, login, password management, and token refreshing using a **dual-token JWT architecture** designed for real-world applications.

---

## 🚀 Features

* Secure user registration & login
* Password hashing with **bcrypt**
* Dual-token authentication:

* **Main Token** → Access protected routes
* **Temp Token** → Refresh tokens securely
* Password reset & change flows
* Input validation using **Zod**
* Database access via **Prisma ORM**
* UUID-based user identification
* Clean, modular folder structure

---

## 🧰 Technology Stack

* **Runtime**: Node.js
* **Framework**: Express.js
* **Database**: PostgreSQL
* **ORM**: Prisma
* **Authentication**: JSON Web Tokens (JWT)
* **Validation**: Zod
* **Security**: Bcrypt

---

## 📂 Project Structure

```
d:/Auth/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── config/
│   │   └── prisma.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── routes/
│   │   ├── register.route.js
│   │   ├── login.route.js
│   │   ├── refreshToken.route.js
│   │   ├── forgotPassword.route.js
│   │   ├── resetPassword.route.js
│   │   └── changePassword.route.js
│   ├── validators/
│   │   └── auth.schema.js
│   ├── app.js
│   └── server.js
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Install Dependencies

```bash
npm install
```

---

### 2️⃣ Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_TEMP_SECRET="your_temp_secret"
JWT_MAIN_SECRET="your_main_secret"
JWT_RESET_SECRET="your_reset_secret"
PORT=5000
```

> ⚠️ **Note**: Use a different port from your frontend (e.g., Next.js uses `3000`).

---

### 3️⃣ Database Setup

```bash
npx prisma db push
```

---

### 4️⃣ Run the Server

**Development**

```bash
npm run dev
```

**Production**

```bash
npm start
```

Server runs on:

```
http://localhost:5000
```

---

## 🔗 API Endpoints

**Base URL:** `/api/auth`

| Method | Endpoint           | Description            | Auth Required |
| ------ | ------------------ | ---------------------- | ------------- |
| POST   | `/register`        | Register new user      | ❌             |
| POST   | `/login`           | User login             | ❌             |
| POST   | `/refresh-token`   | Refresh tokens         | ❌             |
| POST   | `/forgot-password` | Request password reset | ❌             |
| POST   | `/reset-password`  | Reset password         | ❌             |
| POST   | `/change-password` | Change password        | ✅ Main Token  |

---

## 🔐 Authentication Flow

1. **Register** → Creates a new user
2. **Login** → Returns:

   * `main_key` (2h) → Access protected routes
   * `temp_key` (30m) → Refresh tokens
3. **Protected Requests** → Use `main_key`
4. **Refresh Token** → Send `temp_key` to get new tokens

### 🔑 Authorization Header

```http
Authorization: Bearer <main_key>
```

---

## 📦 Database Schema

```prisma
model User {
  user_id   String   @id @default(uuid())
  user_name String
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
}
```

---

## ✅ Validation & Error Handling

All inputs are validated using **Zod** before reaching controllers.

### ❌ Validation Error Response Example

```json
{
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    }
  ]
}
```

---

## 🧪 API Testing

### 🟢 Postman Testing

#### Example: Register User

**POST** `/api/auth/register`

```json
{
  "user_name": "Ajay",
  "email": "ajay@gmail.com",
  "password": "123456"
}
```

---

#### Example: Change Password (Protected)

**POST** `/api/auth/change-password`

**Headers**

```
Authorization: Bearer <main_key>
```

**Body**

```json
{
  "old_password": "123456",
  "new_password": "newpass123"
}
```

---

### 🟣 Jest (Automated Testing – Optional Setup)

#### Install testing tools

```bash
npm install --save-dev jest supertest
```

#### Sample Test (`tests/auth.test.js`)

```js
const request = require("supertest");
const app = require("../src/app");

describe("Auth API", () => {
  it("should register a user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        user_name: "Test User",
        email: "test@example.com",
        password: "123456",
      });

    expect(res.statusCode).toBe(201);
  });
});
```

Run tests:

```bash
npx jest
```

---

## 🔒 Security Notes

* Passwords are hashed using **bcrypt**
* JWT secrets must be kept secure
* Rate limiting is recommended for:

  * `/login`
  * `/forgot-password`
  * `/refresh-token`
* Token invalidation on password change is recommended for production

---

## 📌 Future Improvements

* Refresh token rotation
* Token revocation on password change
* Rate limiting with `express-rate-limit`
* Email & OTP verification
* Docker support
* Role-based access control (RBAC)

---

## 👨‍💻 Author

**Ajay R**
Backend Developer | Node.js | Prisma | PostgreSQL 