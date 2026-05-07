# CareerFlow – Full Stack Job Portal 🚀

CareerFlow is a Full Stack Job Portal web application where **Students can search and apply for jobs** and **Recruiters can post jobs and manage applicants**.  
This project is built using the MERN Stack with authentication, role-based access, and real-time job updates.

---

## 🔥 Features

### 👨‍🎓 Student Features
- Browse latest jobs
- Search jobs by title or description
- View job details
- Apply for jobs
- Track applied jobs

### 🧑‍💼 Recruiter Features
- Create and manage companies
- Post new jobs
- View all posted jobs
- See applicants for each job
- Update application status (Accepted / Rejected)

### ⚙️ Core Features
- User authentication using JWT
- Role-based access (Student / Recruiter)
- File upload using Cloudinary
- MongoDB database integration
- Redux state management
- Responsive UI
- Secure cookies
- REST API architecture

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Redux Toolkit
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- JWT Authentication
- Cloudinary (Image upload)
- Multer

---

## 📂 Project Structure

CareerFlow
│
├── backend
│ ├── controllers
│ ├── models
│ ├── routes
│ ├── middlewares
│ ├── utils
│ └── index.js
│
├── frontend
│ ├── components
│ ├── redux
│ ├── hooks
│ └── pages
│
└── README.md


---

## 🚀 How to Run Locally

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Satyashil1210/CareerFlow-Full-Stack-Job-Portal.git

2️⃣ Backend Setup
cd backend
npm install


Create a .env file inside backend folder.

3️⃣ Frontend Setup
cd frontend
npm install
npm run dev

🔐 Environment Variables (Backend .env file)
PORT=3000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secret_key

CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret

🎯 API Endpoints
Auth

POST /api/v1/user/register

POST /api/v1/user/login

GET /api/v1/user/logout

Job

GET /api/v1/job

POST /api/v1/job/post

GET /api/v1/job/:id

Application

GET /api/v1/application/apply/:jobId

GET /api/v1/application/get

GET /api/v1/application/:id/applicants

📸 Screenshots

(Add screenshots here later for more impact)

🧠 About the Developer

👤 Satyashil Gaur
Developer | MERN Stack Enthusiast | Career-focused Engineer

⭐ Support

If you like the project:

Star the repo ⭐

Fork it 🍴

Contribute 👨‍💻

📬 Contact

For feedback or suggestions, reach out via GitHub.

© 2025 | CareerFlow – Full Stack Job Portal


---
