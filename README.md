1. Support Ticket Management System
A full-stack MERN application for managing customer support tickets. Users can log in, create and manage tickets, track ticket status, and view dashboard statistics.

2. Features
- Secure login using JWT authentication
- Dashboard with total, open, in-progress, and resolved ticket counts
- Create, view, update, and delete support tickets
- Filter tickets by status
- Ticket priorities: Low, Medium, High
- Ticket statuses: Open, In Progress, Resolved
- User-specific ticket access
- Responsive user interface
- MongoDB database integration

3. Tech Stack

Frontend:-
- React.js
- Vite
- React Router
- Axios
- CSS

Backend:-
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs


4. How to start 

Backend setup:-
cd backend
npm install


Create a .env file using .env.example as a reference:

.env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

5. Create the default login user:-
node seed.js


6. Start the backend:-
npm run dev


The backend runs at http://localhost:5000

7. Frontend setup

Open a second terminal:

cd frontend
npm install
npm run dev


## Default Login

1. The default user is created using the values configured in the backend `.env` file. Run `node seed.js` before logging in.
2. As instructed one default user is already created in mongodb for login testing


**Satyam Kachhi**
