# Quoro Posts

A small Express + EJS project for creating, viewing, editing, and deleting posts. The app uses in-memory data, so posts reset when the server restarts.

## Features

- View all posts on the home page
- Create a new post
- Open a post details page
- Edit a post
- Delete a post
- Uses `method-override` to support `PATCH` and `DELETE` from HTML forms

## Tech Stack

- Node.js
- Express
- EJS
- method-override
- uuid

## Project Structure

- `index.js` - Express server and route handlers
- `views/` - EJS templates for the UI
- `public/` - Static assets such as `style.css`

## Getting Started

### Prerequisites

- Node.js installed on your machine

### Install Dependencies

```bash
npm install
```

### Run the App

```bash
node index.js
```

The server runs on port `8080` by default.

Open this in your browser:

```text
http://localhost:8080/posts
```

## Routes

- `GET /posts` - Show all posts
- `GET /posts/new` - Show the create post form
- `POST /post` - Create a new post
- `GET /posts/:id` - Show one post
- `GET /posts/:id/edit` - Show the edit form
- `PATCH /posts/:id` - Update a post
- `DELETE /posts/:id` - Delete a post

## Notes

- This project currently stores posts in memory only. If you refresh the server, the sample posts return.
- The app uses EJS templates located in `views/`.
