
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# Prescripto – Doctor Appointment Booking Web Application

Prescripto is a modern **full-stack doctor appointment booking platform** developed using the **MERN Stack** — MongoDB, Express.js, React.js, and Node.js. The application is designed to simplify the healthcare appointment process by allowing users to search doctors, view profiles, and book appointments online with ease.

This project was created by me as part of my learning journey and development practice, inspired by tutorials from the **GreatStack** YouTube channel, with my own setup, coding practice, and implementation.

---

## 🌟 Project Overview

Booking doctor appointments traditionally can be time-consuming and inconvenient. Prescripto solves this problem by providing an online system where users can:

* Browse available doctors by speciality
* View doctor details and availability
* Book appointments instantly
* Manage profile information
* Access a responsive and user-friendly interface

The goal of this project is to demonstrate how real-world healthcare systems can be built using modern web technologies.

---

## 🚀 Features

### 👤 User Features

* User registration and login authentication
* Secure account access
* View and update profile details
* Book appointments online
* Check appointment information
* Easy navigation and responsive UI

### 👨‍⚕️ Doctor Features

* Display doctor profiles
* Show speciality and experience
* Appointment availability display

### 💻 System Features

* Full-stack MERN architecture
* Dynamic frontend with React.js
* REST API backend using Express.js
* MongoDB database integration
* Responsive design for desktop, tablet, and mobile
* Clean modern interface using Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js
* JWT Authentication

### Database

* MongoDB
* Mongoose

---

## 📁 Folder Structure

```bash
Prescripto/
│── frontend/        # React Frontend
│── backend/         # Node.js + Express Backend
│── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally on your system.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/prescripto.git
```

### 2️⃣ Navigate to Project Folder

```bash
cd prescripto
```

---

## 🔹 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```bash
http://localhost:5173
```

---

## 🔹 Backend Setup

Open a new terminal:

```bash
cd backend
npm install
npm start
```

Backend will run on:

```bash
http://localhost:4000
```

---

## 🔐 Environment Variables

Create a `.env` file inside the backend folder and add:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=4000
```

---

## 📸 Screenshots

You can add screenshots here after deployment or project completion.

Example:

* Home Page
* Doctor Listing Page
* Appointment Booking Page
* Login / Register Page
* Profile Page

---

## 🎯 Learning Outcomes

Through this project, I learned:

* Full-stack web development using MERN
* API creation and integration
* Authentication systems using JWT
* React routing and state management
* Database connection using MongoDB
* Responsive UI design using Tailwind CSS
* Real-world project structure and deployment readiness

---

## 📚 Credits

Special thanks to the **GreatStack YouTube Channel** for guidance and educational tutorials that helped me build and understand this project.

This project was recreated, customized, and developed by me for learning and portfolio purposes.

---

## 🌍 Future Improvements

Planned upgrades for the project:

* Payment gateway integration
* Admin dashboard
* Doctor login panel
* Appointment cancellation system
* Email notifications
* Video consultation support
* Advanced search filters

---

## 📄 License

This project is open-source and available for educational and personal use.

---

## 🙌 Connect

If you like this project, feel free to star the repository and share feedback.

**Made with dedication and learning spirit 🚀**

