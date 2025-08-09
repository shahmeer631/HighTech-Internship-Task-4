# Blog API

A RESTful API for a blog system built with Node.js, Express, and MongoDB.

## Features

- CRUD operations for blog posts
- User authentication with JWT
- Author management
- Pagination for list endpoints
- Error handling
- Input validation

## Technologies Used

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
   ```
   git clone <repository-url>
   cd blog-api
   ```

2. Install dependencies
   ```
   npm install
   ```

3. Configure environment variables
   - Create a `.env` file in the root directory
   - Add the following variables:
     ```
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/blog-api
     JWT_SECRET=your_jwt_secret_key
     JWT_EXPIRE=30d
     ```

4. Start the server
   - For development:
     ```
     npm run dev
     ```
   - For production:
     ```
     npm start
     ```

## API Documentation

### Authentication

#### Register a new user

```
POST /api/auth/register
```

Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login

```
POST /api/auth/login
```

Request body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Get current user

```
GET /api/auth/me
```

Headers:
```
Authorization: Bearer <token>
```

Response:
```json
{
  "success": true,
  "data": {
    "_id": "60f1a5b5c2e8d50015b7b0a1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2023-07-16T12:00:00.000Z"
  }
}
```

### Posts

#### Get all posts (with pagination)

```
GET /api/posts?page=1&limit=10
```

Response:
```json
{
  "success": true,
  "count": 2,
  "pagination": {
    "next": {
      "page": 2,
      "limit": 10
    }
  },
  "data": [
    {
      "_id": "60f1a5b5c2e8d50015b7b0a2",
      "title": "First Blog Post",
      "content": "This is the content of the first blog post.",
      "author": {
        "_id": "60f1a5b5c2e8d50015b7b0a1",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2023-07-16T12:00:00.000Z",
      "updatedAt": "2023-07-16T12:00:00.000Z"
    },
    {
      "_id": "60f1a5b5c2e8d50015b7b0a3",
      "title": "Second Blog Post",
      "content": "This is the content of the second blog post.",
      "author": {
        "_id": "60f1a5b5c2e8d50015b7b0a1",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2023-07-16T12:30:00.000Z",
      "updatedAt": "2023-07-16T12:30:00.000Z"
    }
  ]
}
```

#### Get a single post

```
GET /api/posts/:id
```

Response:
```json
{
  "success": true,
  "data": {
    "_id": "60f1a5b5c2e8d50015b7b0a2",
    "title": "First Blog Post",
    "content": "This is the content of the first blog post.",
    "author": {
      "_id": "60f1a5b5c2e8d50015b7b0a1",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "createdAt": "2023-07-16T12:00:00.000Z",
    "updatedAt": "2023-07-16T12:00:00.000Z"
  }
}
```

#### Create a new post

```
POST /api/posts
```

Headers:
```
Authorization: Bearer <token>
```

Request body:
```json
{
  "title": "New Blog Post",
  "content": "This is the content of the new blog post."
}
```

Response:
```json
{
  "success": true,
  "data": {
    "_id": "60f1a5b5c2e8d50015b7b0a4",
    "title": "New Blog Post",
    "content": "This is the content of the new blog post.",
    "author": "60f1a5b5c2e8d50015b7b0a1",
    "createdAt": "2023-07-16T13:00:00.000Z",
    "updatedAt": "2023-07-16T13:00:00.000Z"
  }
}
```

#### Update a post

```
PUT /api/posts/:id
```

Headers:
```
Authorization: Bearer <token>
```

Request body:
```json
{
  "title": "Updated Blog Post",
  "content": "This is the updated content of the blog post."
}
```

Response:
```json
{
  "success": true,
  "data": {
    "_id": "60f1a5b5c2e8d50015b7b0a2",
    "title": "Updated Blog Post",
    "content": "This is the updated content of the blog post.",
    "author": "60f1a5b5c2e8d50015b7b0a1",
    "createdAt": "2023-07-16T12:00:00.000Z",
    "updatedAt": "2023-07-16T13:30:00.000Z"
  }
}
```

#### Delete a post

```
DELETE /api/posts/:id
```

Headers:
```
Authorization: Bearer <token>
```

Response:
```json
{
  "success": true,
  "data": {}
}
```

### Authors

#### Get all authors (with pagination)

```
GET /api/authors?page=1&limit=10
```

Response:
```json
{
  "success": true,
  "count": 2,
  "pagination": {
    "next": {
      "page": 2,
      "limit": 10
    }
  },
  "data": [
    {
      "_id": "60f1a5b5c2e8d50015b7b0a1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2023-07-16T12:00:00.000Z"
    },
    {
      "_id": "60f1a5b5c2e8d50015b7b0a5",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "role": "user",
      "createdAt": "2023-07-16T14:00:00.000Z"
    }
  ]
}
```

#### Get a single author with their posts

```
GET /api/authors/:id
```

Response:
```json
{
  "success": true,
  "data": {
    "author": {
      "_id": "60f1a5b5c2e8d50015b7b0a1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2023-07-16T12:00:00.000Z"
    },
    "posts": [
      {
        "_id": "60f1a5b5c2e8d50015b7b0a2",
        "title": "Updated Blog Post",
        "createdAt": "2023-07-16T12:00:00.000Z"
      },
      {
        "_id": "60f1a5b5c2e8d50015b7b0a3",
        "title": "Second Blog Post",
        "createdAt": "2023-07-16T12:30:00.000Z"
      },
      {
        "_id": "60f1a5b5c2e8d50015b7b0a4",
        "title": "New Blog Post",
        "createdAt": "2023-07-16T13:00:00.000Z"
      }
    ]
  }
}
```

## Error Handling

All endpoints return appropriate HTTP status codes and error messages in case of failure.

Example error response:
```json
{
  "success": false,
  "error": "Post not found with id of 60f1a5b5c2e8d50015b7b0a9"
}
```

## Authentication

Protected routes require a valid JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

You can obtain a token by registering a new user or logging in with an existing user."# HighTech-Internship-Task-4" 
