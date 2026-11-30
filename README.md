# MERN API Project Overview

## Project Summary

This project is an Express.js REST API connected to MongoDB through Mongoose. It currently provides user signup, signin, JWT authentication, logout, and profile upload operations.

The project is named `myexpress` in [package.json](package.json), and the application is started by [server.js](server.js) on port `8000`.

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JSON Web Tokens
- Multer
- dotenv
- nodemon for development

## Project Structure

- [server.js](server.js) - Creates the Express application, enables JSON request parsing, connects to MongoDB, mounts user routes, and starts the server.
- [config/db.js](config/db.js) - Opens the Mongoose connection to `mongodb://localhost:27017/olx`.
- [models/userModel.js](models/userModel.js) - Defines the Mongoose `User` schema.
- [controller/userController.js](controller/userController.js) - Contains user CRUD business logic.
- [routes/userRoutes.js](routes/userRoutes.js) - Maps HTTP methods and URL paths to user controller functions.
- [middleware/auth.js](middleware/auth.js) - Verifies JWT authentication tokens.
- [models/productModel.js](models/productModel.js) - Defines the Mongoose `Product` schema.
- [controller/productController.js](controller/productController.js) - Handles product CRUD and paginated listing.
- [routes/productRoutes.js](routes/productRoutes.js) - Maps product endpoints to controller functions.
- [models/productModel.js](models/productModel.js) - Empty placeholder for the future product model.
- [routes/productRoutes.js](routes/productRoutes.js) - Empty placeholder for future product routes.
- [routes/CategoryRoutes.js](routes/CategoryRoutes.js) - Empty placeholder for future category routes.

## Request Flow

1. A client sends an HTTP request to `http://localhost:8000`.
2. Express parses the JSON body when the request contains JSON.
3. The `/api/v1/users` prefix forwards the request to [routes/userRoutes.js](routes/userRoutes.js).
4. The matching route calls a function in [controller/userController.js](controller/userController.js).
5. The controller reads or updates documents through the `User` model.
6. Mongoose communicates with MongoDB.
7. The controller returns a JSON response and HTTP status to the client.

## User API Endpoints

All endpoints use the base URL:

```text
http://localhost:8000/api/v1/users
```

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/signup` | Creates a user and returns a JWT |
| POST | `/signin` | Authenticates a user and returns a JWT |
| POST | `/profile` | Protected profile endpoint that accepts a `photo` file |
| POST | `/logout` | Protected logout endpoint |
| POST | `/change-password` | Changes the authenticated user's password |
| POST | `/forgot-password` | Generates a short-lived password reset token |
| POST | `/reset-password` | Resets the password using a valid reset token |

Example signup body:

```json
{
  "name": "Demo User",
  "email": "demo@example.com",
  "password": "secret123",
  "age": 25,
  "city": "Pune"
}
```

## User Data Model

The `User` model currently stores:

- `name`: String
- `email`: String
- `password`: String containing a bcrypt hash
- `age`: Number
- `city`: String

New and updated passwords are hashed with bcrypt using 12 salt rounds.

JWT access is configured by `JWT_SECRET`. Authentication middleware reads the token from the `Authorization` header.
Profile uploads are processed by Multer and stored in the `uploads` directory.

## What Is Covered So Far

- Express server setup
- JSON request body support
- MongoDB connection through Mongoose
- Local MongoDB database configuration
- User Mongoose schema
- User route definitions
- User signup and signin
- JWT creation and verification
- Protected profile route
- Logout route
- Multer profile photo upload
- Environment variable configuration
- Password hashing for create and update operations
- Basic success JSON responses
- Comments explaining the main project flow and modules

## Run the Project

Start MongoDB locally, ensure database name `olx` is available, and install dependencies:

```bash
npm install
```

Start normally:

```bash
npm start
```

Start with automatic restart:

```bash
npm run dev
```

## Current Limitations

- No authentication or authorization middleware is implemented.
- Product and category modules are placeholders and have no routes or models.
- Request validation and duplicate-email checks are not implemented.
- Error responses are mainly logged to the console and do not return consistent JSON error payloads.
- Database configuration is hard-coded to local MongoDB.
- The update flow hashes any provided password, but does not require or validate fields.
- There are currently no automated tests.
