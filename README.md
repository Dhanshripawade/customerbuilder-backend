# Backend - Form Builder Server

## Setup
1. `cd backend`
2. `npm install`
3. Ensure MongoDB is running locally (default URI in .env is mongodb://127.0.0.1:27017/form-builder)
4. `npm run dev` (requires nodemon) or `npm start`

## Endpoints
- POST /api/upload/single -> form-data key 'file' -> returns { url }
- POST /api/upload/multiple -> form-data key 'files' -> returns { urls }
- POST /api/forms -> JSON body of form (title, headerImage, questions, ...)
- GET /api/forms -> list forms
- GET /api/forms/:id -> get form
- POST /api/forms/:id/responses -> submit answers
