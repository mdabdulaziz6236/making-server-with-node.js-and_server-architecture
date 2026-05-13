# Learning Node.js - Simple Product API

This is a simple Node.js HTTP server built with TypeScript that provides a REST API for managing products. The project demonstrates building a web server without using frameworks like Express, using only Node.js built-in modules.

## Features

- RESTful API for product management
- JSON file-based data storage
- TypeScript support
- Environment configuration
- CRUD operations for products

## Project Structure

```
src/
├── server.ts              # Main server file
├── config/
│   └── index.ts           # Configuration (port from .env)
├── controller/
│   └── product.controller.ts  # Product API logic
├── database/
│   └── db.json            # JSON data storage
├── routes/
│   └── route.ts           # Route handling
├── service/
│   └── product.service.ts # Data access layer
├── types/
│   └── product.type.ts    # TypeScript interfaces
└── utility/
    ├── parseBody.ts       # Request body parsing
    └── sendResponse.ts    # Response formatting
```

## API Endpoints

### GET /
Returns a welcome message.

**Response:**
```json
{
  "success": true,
  "message": "This is root route."
}
```

### GET /products
Retrieves all products.

**Response:**
```json
{
  "success": true,
  "message": "Products retrieved successfully.",
  "data": [
    {
      "id": 1,
      "name": "Apple iPhone 15",
      "price": 999,
      "sold": 120,
      "description": "Latest Apple smartphone with A16 Bionic chip..."
    }
  ]
}
```

### GET /products/:id
Retrieves a specific product by ID.

**Response:**
```json
{
  "success": true,
  "message": "Product retrieved successfully.",
  "data": {
    "id": 1,
    "name": "Apple iPhone 15",
    "price": 999,
    "sold": 120,
    "description": "Latest Apple smartphone with A16 Bionic chip..."
  }
}
```

### POST /products
Creates a new product.

**Request Body:**
```json
{
  "name": "New Product",
  "price": 100,
  "sold": 0,
  "description": "Product description"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully.",
  "data": {
    "id": 1234567890,
    "name": "New Product",
    "price": 100,
    "sold": 0,
    "description": "Product description"
  }
}
```

## Setup and Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd learning_node
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the root directory:
   ```
   PORT=3000
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

   The server will start on the port specified in your `.env` file and watch for file changes.

## How It Works

### Server Architecture

The application follows a layered architecture:

1. **Server Layer** (`server.ts`): Creates the HTTP server and delegates request handling to the route handler.

2. **Routing Layer** (`routes/route.ts`): Matches incoming requests to appropriate controllers based on URL and HTTP method.

3. **Controller Layer** (`controller/product.controller.ts`): Contains the business logic for handling product-related requests. It parses request bodies, calls service methods, and sends responses.

4. **Service Layer** (`service/product.service.ts`): Handles data operations - reading from and writing to the JSON database file.

5. **Utility Layer**: 
   - `parseBody.ts`: Parses JSON request bodies
   - `sendResponse.ts`: Formats and sends JSON responses

### Data Storage

Products are stored in `src/database/db.json` as a JSON array. The service layer uses Node.js `fs` module to read and write data synchronously.

### Type Safety

The project uses TypeScript interfaces defined in `types/product.type.ts` to ensure type safety across the application.

## Technologies Used

- **Node.js**: Runtime environment
- **TypeScript**: Type-safe JavaScript
- **tsx**: TypeScript execution and REPL
- **dotenv**: Environment variable management

## Development

The project uses `tsx watch` for development, which provides hot reloading when files change.

## Learning Objectives

This project demonstrates:
- Building HTTP servers with Node.js built-in modules
- REST API design principles
- File-based data persistence
- TypeScript integration
- Modular code organization
- Environment configuration
- Request/response handling