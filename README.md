Lab 8 - RESTful Services using Express and MongoDB

## Aim

To build simple RESTful services using Node.js, Express.js and MongoDB.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- MongoDB Node.js Driver
- Postman

## REST API Operations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /students | Retrieve all students |
| POST | /students | Add a new student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Sample Student

```json
{
    "regNo": "2647117",
    "name": "Chethan",
    "course": "MCA"
}