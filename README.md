# Vibe Coding Assistant

This project is a web-based coding assistant with a chatbot interface.

## Project Structure

The project is a monorepo with two main parts:

-   `backend`: A Node.js and Express-based server that connects to the OpenAI API to provide coding assistance.
-   `chatbot-service`: A React-based frontend that provides the user interface for interacting with the chatbot.

## Getting Started

### Prerequisites

-   Node.js and npm
-   An OpenAI API key

### Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend` directory and add your OpenAI API key:
    ```
    OPENAI_API_KEY=your_api_key_here
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```
    The server will be running on `http://localhost:3001`.

### Frontend Setup

1.  Navigate to the `chatbot-service` directory:
    ```bash
    cd chatbot-service
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Start the React application:
    ```bash
    npm start
    ```
    The application will open in your browser at `http://localhost:3000`.
