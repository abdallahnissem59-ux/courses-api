# Courses API

A small REST API for courses built with Node.js, Express and MongoDB.

## Requirements

- Node.js
- MongoDB running on your machine

## Install and run

npm install
npm start

The server runs on http://localhost:3000 and connects to the database `CoursesDB` on `mongodb://127.0.0.1:27017`.

If you want another port or another connection string, set `PORT` or `MONGO_URI` before starting:

MONGO_URI=mongodb://127.0.0.1:27017/CoursesDB PORT=3000 npm start

## Course fields

- `_id`
- `name`
- `instructor-name`
- `description`

The field name `instructor-name` has a dash, so in JSON it is written inside quotes:

```
{
  "name": "Database Systems",
  "instructor-name": "Dr. Ahmed Sami",
  "description": "Intro to relational databases"
}
```

## Endpoints

| Method | Route | Description |
| --- | --- | --- |
| GET | `/courses` | Get all courses |
| GET | `/courses/:id` | Get one course by id |
| POST | `/courses` | Add a new course |
| PUT | `/courses/:id` | Update a course |
| DELETE | `/courses/:id` | Delete a course |
| GET | `/courses/search?name=data` | Search courses by name (part of the name, any case) |

## Examples

Get all courses:

curl http://localhost:3000/courses

Get one course:

curl http://localhost:3000/courses/68f1c2b3a4d5e6f708192a3b

Add a course:

curl -X POST http://localhost:3000/courses -H "Content-Type: application/json" -d '{"name":"Database Systems","instructor-name":"Dr. Ahmed Sami","description":"Intro to SQL"}'

Update a course:

curl -X PUT http://localhost:3000/courses/68f1c2b3a4d5e6f708192a3b -H "Content-Type: application/json" -d '{"description":"Relational databases, SQL and normalization"}'

Delete a course:

curl -X DELETE http://localhost:3000/courses/68f1c2b3a4d5e6f708192a3b

Search by name:

curl "http://localhost:3000/courses/search?name=data"
