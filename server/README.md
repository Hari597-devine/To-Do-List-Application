# CSE230C Week 7 Assignment - To-Do List REST API

## Introduction

For this Week 7 assignment, I developed a REST API for a collaborative To-Do List application. The main purpose of this project is to create an API that can store and manage tasks using different HTTP methods.

I used Node.js and Express.js for the backend and MongoDB with Mongoose for database storage. I also used Postman to test all the API endpoints.

The API allows users to create, view, update, filter, and delete tasks.

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Postman

---

## Project Structure

```text
server/
│
├── models/
│   └── Task.js
│
├── routes/
│   └── TaskRoute.js
│
├── postman/
│   └── Task-API.postman_collection.json
│
├── .env
├── .env.example
├── .gitignore
├── README.md
├── index.js
├── package.json
└── package-lock.json