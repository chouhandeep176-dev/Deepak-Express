#  Express Projects Collection

This repository contains multiple Express.js projects (authentication,
bcrypt, APIs, etc.).

##  Project Structure

project-root/ project-1/ project-2/ project-3/
<br>
Each folder is an independent Express app.
<br>

##  Setup Instructions

### 1. Clone the repository

git clone https://github.com/your-username/your-repo.git 
<br>
cd your-repo

### 2. Choose a project

cd project-folder-name

### 3. Install dependencies

npm install

### 4. Create .env file

Create a .env file(look at .env.example for reference) in the project root and add:
<br>

DB_URI=your_mongodb_connection_string 
<br>
secretKey=your_jwt_secret
<br>
PORT=3000
<br>
(other folders ignored but .gitignore)

### 5. Run the server

npm start

## Environment Variables

DB_URI → MongoDB connection string\<br>

secretKey → JWT secret key\<br>

PORT → Server port<br>


##  Important Notes

-   .env files are not included for security reasons\<br>

-   Use .env.example as reference\<br>

-   Make sure MongoDB Atlas IP is allowed (0.0.0.0/0 for testing)<br>


##  Tech Stack

-   Node.js\<br>

-   Express.js\<br>

-   MongoDB\<br>

-   Mongoose\<br>

-   JWT / Bcrypt<br>


##  Tip

Each project is standalone --- repeat setup steps for each folder.

## Author

Deepak Chouhan
