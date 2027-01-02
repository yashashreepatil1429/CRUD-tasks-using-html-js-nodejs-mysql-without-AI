# CRUD-tasks-using-html-js-nodejs-mysql-without-AI

## Run the app

Create the database and table, then run `npm start` and visit
`http://localhost:3001` in a browser:

```sql
CREATE DATABASE crudnodejs;
USE crudnodejs;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstname VARCHAR(100) NOT NULL,
    lastname VARCHAR(100) NOT NULL,
    emailid VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);
```

The API listens on `http://localhost:3001` and provides these user operations:

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/register` | Create a user |
| `GET` | `/users` | Retrieve all users |
| `GET` | `/users/:id` | Retrieve one user |
| `PUT` | `/users/:id` | Update a user's name and email |
| `DELETE` | `/users/:id` | Delete a user |

User retrieval responses omit the password.