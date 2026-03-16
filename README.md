# AI Quiz Builder

An AI-powered quiz generation web application that dynamically creates
multiple-choice quizzes based on a user-provided topic and difficulty
level. The application uses AI and factual context from Wikipedia to
generate relevant quiz questions with explanations.

------------------------------------------------------------------------

# Features

-   Generate quizzes on any topic
-   Select difficulty level (Easy / Medium / Hard)
-   AI-generated multiple-choice questions
-   Automatic scoring system
-   Detailed explanations for answers
-   Quiz history tracking using LocalStorage
-   Uses real factual context from Wikipedia

------------------------------------------------------------------------

# System Architecture

The application follows a simple client-server architecture.

## 1. Frontend (Client Layer)

Technologies used: - HTML - Vanilla JavaScript - Browser LocalStorage

Responsibilities: - Accept user input (topic and difficulty) - Send
request to backend API - Display quiz questions and options - Calculate
quiz score - Display explanations - Store and display past quiz attempts

Workflow: 1. User enters a topic and selects difficulty. 2. JavaScript
sends a request to the backend. 3. Backend returns generated quiz
questions. 4. Questions are rendered dynamically in the browser. 5. User
submits answers and receives score and explanations.

------------------------------------------------------------------------

## 2. Backend (Server Layer)

Technology used: - PHP

Responsibilities: - Handle quiz generation requests - Fetch contextual
information about the topic - Build prompts for the AI model - Call the
AI API - Process and return structured quiz data

Backend Process: 1. Receive topic and difficulty parameters. 2. Fetch
topic summary from Wikipedia. 3. Create a structured prompt including
context. 4. Send the prompt to the AI model. 5. Parse AI response into
valid JSON. 6. Return quiz data to the frontend.

------------------------------------------------------------------------

# AI Tools Used

## AI Model

Google Gemini 2.5 Flash

Reasons for choosing this model: - Fast response time - Good at
generating structured content - Reliable text generation -
Cost-efficient compared to larger models - Easy integration via API

The AI generates: - Quiz questions - Multiple-choice options - Correct
answers - Short explanations

------------------------------------------------------------------------

## Knowledge Source

Wikipedia REST API

Purpose: - Retrieve factual summaries for the quiz topic - Provide
context to the AI model - Improve accuracy of generated questions

------------------------------------------------------------------------

# Technical Decisions

## PHP Backend

PHP was selected because: - Easy integration with REST APIs - Built-in
support for cURL - Fast development for lightweight services - Simple
JSON handling

## Vanilla JavaScript Frontend

Vanilla JavaScript was chosen because: - The project is small - Faster
implementation - No dependency management required - Works directly in
the browser

## Client-Side Storage

Quiz attempts are stored in LocalStorage which allows: - No database
requirement - Fast retrieval - Simple implementation

