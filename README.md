🧭 Task Tracker

# 🚀 Task Tracker

A full-stack **Task Tracking Web Application** that helps users create, manage, and monitor their tasks efficiently.  
Built with **React (Vite + Tailwind CSS)** on the frontend and **Node.js (Express + MongoDB)** on the backend.

---

## 🧩 Features

### 🔹 Frontend
- 📝 Add, view, and delete tasks in real time  
- ✅ Mark tasks as complete or pending  
- 🧭 Responsive UI with Tailwind CSS  
- ⚡ Fast development using Vite  
- 🎨 Modern design with gradients and Poppins font  

### 🔹 Backend
- 🌐 RESTful API built with Express.js  
- 💾 MongoDB database for task persistence  
- 🧠 Mongoose for schema modeling  
- 🔐 Secure CORS and environment variable configuration  
- 🔄 Supports CRUD operations (Create, Read, Update, Delete)

---

## 🛠️ Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React.js (Vite) |
| **Styling** | Tailwind CSS |
| **Backend** | Node.js + Express |
| **Database** | MongoDB (Mongoose ORM) |
| **API Calls** | Axios |
| **Build Tool** | Vite |

---

## 📂 Project Structure

task-tracker/
├── backend/
│ ├── server.js
│ ├── package.json
│ ├── .env
│ ├── config/
│ │ └── db.js
│ ├── models/
│ │ └── Task.js
│ ├── routes/
│ │ └── taskRoutes.js
│ └── controllers/
│ └── taskController.js
│
├── frontend/
│ ├── vite-project/
│ │ ├── public/
│ │ ├── src/
│ │ │ ├── components/
│ │ │ │ ├── Navbar.jsx
│ │ │ │ ├── TaskForm.jsx
│ │ │ │ └── TaskList.jsx
│ │ │ ├── pages/
│ │ │ │ └── Dashboard.jsx
│ │ │ ├── App.jsx
│ │ │ ├── main.jsx
│ │ │ └── index.css
│ │ ├── vite.config.js
│ │ ├── postcss.config.js
│ │ ├── tailwind.config.js
│ │ └── package.json
│
└── README.md


---

## ⚙️ Installation & Setup

### 🔧 Prerequisites
- Node.js and npm installed  
- MongoDB running locally or using MongoDB Atlas  

---

### 🖥️ Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend

2. Install dependencies:
    npm install

3. Start the backend server:
    npm run dev 

💻 Frontend Setup

1. Navigate to the frontend folder:
   cd frontend/vite-project

2. Install dependencies:
   npm install

3. Run the frontend:
   npm run dev

4. Open your browser at:
   http://localhost:5173

🌐 API Endpoints
Method	Endpoint	Description
GET	/api/tasks	Get all tasks
POST	/api/tasks	Add a new task
PUT	/api/tasks/:id	Update a task
DELETE	/api/tasks/:id

🧠 How It Works
. The frontend (React) sends API requests using Axios.
. The backend (Node.js + Express) handles routes and interacts with MongoDB.
. The database (MongoDB) stores all task details such as title, description, and status.
. Data updates in real time and syncs seamlessly with the frontend interface.

🚧 Future Improvements
. 🔐 Add user authentication (JWT + bcrypt)
. 📱 Add drag-and-drop task reordering
. 🕓 Implement due dates and reminders
. ☁️ Deploy backend on Render / Railway and frontend on Netlify / Vercel

