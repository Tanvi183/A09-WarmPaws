# 🐾 WarmPaws

A modern, responsive **React web application** built with **Tailwind CSS** and **DaisyUI**, designed to deliver a clean and interactive user experience for a pet care and coaching platform.

---

## 🌐 Live Demo

👉 [Visit WarmPaws Live Website](https://a09-warmpaws.netlify.app/)

---

## 🎯 Project Purpose

**WarmPaws** is a full-featured React-based web platform focused on pet care, wellness, and lifestyle coaching.  
It allows users to explore services, view expert coaches, register or log in, and securely manage their accounts through Firebase authentication.

---

## ✨ Key Features

- 🔐 **Firebase Authentication** (Email, Password & Google Login)
- 🔄 **Password Reset System** (with email autofill and Gmail redirect)
- 🎨 **Fully Responsive Design** using **Tailwind CSS + DaisyUI**
- 💬 **Real-time Notifications** with **react-hot-toast** and **react-toastify**
- 🧭 **Dynamic Routing** powered by **react-router**
- 🧠 **Interactive Animations & Counters** using **react-countup**
- 🌈 **Elegant UI Components** from **DaisyUI** and **Lucide React Icons**
- 🌀 **Carousel & Sliders** implemented with **Swiper**
- ⚡ **Modern Alerts & Modals** using **SweetAlert2**
- 🧩 **Reusable Components Architecture**
- 🚀 **Smooth Gradient Buttons, Hover Effects, and Loading Animations**
- 🔒 **Private Route Protection** for authenticated users
- 📱 **Mobile-First Responsive Design**
- 🎭 **Spring Animations** with **@react-spring/web**

---

## 🛠️ Tech Stack

| Category           | Tools / Libraries                     |
| ------------------ | ------------------------------------- |
| **Frontend**       | React 19, React Router 7             |
| **Styling**        | Tailwind CSS 4, DaisyUI              |
| **Icons**          | React Icons, Lucide React             |
| **UI Effects**     | Swiper, React CountUp, SweetAlert2    |
| **Animations**     | React Spring                          |
| **Notifications**  | React Hot Toast, React Toastify       |
| **Auth & Backend** | Firebase Authentication               |
| **Build Tool**     | Vite 7                               |
| **Linting**        | ESLint 9                             |

---

## 📁 Project Structure

```
src/
├── assets/          # Images and static files
├── component/       # Reusable UI components
│   ├── AboutUs.jsx
│   ├── Banner.jsx
│   ├── ExpertVets.jsx
│   ├── Footer.jsx
│   ├── FreeConsultationForm.jsx
│   ├── Header.jsx
│   ├── Packages.jsx
│   ├── ServiceCard.jsx
│   └── WinterCareTips.jsx
├── firebase/        # Firebase configuration
├── layouts/         # Layout components
├── pages/           # Page components
│   ├── About.jsx
│   ├── EditProfile.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Profile.jsx
│   ├── Services.jsx
│   └── ...
├── provider/        # Context providers
│   ├── AuthProvider.jsx
│   └── PrivateRoute.jsx
└── routes/          # Route configurations
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd warmpaws
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   VITE_apiKey=your_firebase_api_key
   VITE_authDomain=your_firebase_auth_domain
   VITE_projectId=your_firebase_project_id
   VITE_storageBucket=your_firebase_storage_bucket
   VITE_messagingSenderId=your_firebase_messaging_sender_id
   VITE_appId=your_firebase_app_id
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

---

## 📦 Dependencies

### Main Dependencies
```json
{
  "@react-spring/web": "^10.0.3",
  "@tailwindcss/vite": "^4.1.15",
  "daisyui": "^5.3.7",
  "firebase": "^12.4.0",
  "lucide-react": "^0.546.0",
  "react": "^19.1.1",
  "react-countup": "^6.5.3",
  "react-dom": "^19.1.1",
  "react-hot-toast": "^2.6.0",
  "react-icons": "^5.5.0",
  "react-router": "^7.9.4",
  "react-toastify": "^11.0.5",
  "sweetalert2": "^11.26.3",
  "swiper": "^12.0.3",
  "tailwindcss": "^4.1.15"
}
```

### Development Dependencies
```json
{
  "@eslint/js": "^9.36.0",
  "@vitejs/plugin-react": "^5.0.4",
  "eslint": "^9.36.0",
  "vite": "^7.1.7"
}
```
