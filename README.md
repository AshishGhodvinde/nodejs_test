# Ashish Ghodvinde's Node.js App

This is a basic Node.js application created for Ashish Ghodvinde and configured with Docker.

## Features

- Express.js server
- Displays welcome message with your name
- REST API endpoint with information
- Docker containerization

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Docker (optional, for containerization)

### Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```

### Running the Application

#### Without Docker

1. Start the application:
   ```
   npm start
   ```

2. Visit `http://localhost:3000` in your browser

#### With Docker

1. Build the Docker image:
   ```
   docker build -t ashish-ghodvinde-app .
   ```

2. Run the container:
   ```
   docker run -p 3000:3000 ashish-ghodvinde-app
   ```

#### With Docker Compose

1. Run with Docker Compose:
   ```
   docker-compose up
   ```

2. Visit `http://localhost:3000` in your browser

## API Endpoints

- `GET /` - Welcome page
- `GET /about` - JSON response with information

## Author

Ashish Ghodvinde