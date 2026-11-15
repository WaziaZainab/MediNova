# MediNova 🏥

### Modern Care. Connected to You.

MediNova is a full-stack doctor appointment booking platform designed to simplify healthcare access by connecting patients, doctors, and administrators through a unified digital platform.

The platform provides dedicated interfaces for patients, doctors, and administrators, making appointment scheduling and healthcare management more convenient and organized.

## ✨ Key Features

### 👤 Patient Portal
- User registration and secure login.
- Browse doctors by specialization.
- View doctor profiles and availability.
- Book doctor appointments.
- Manage and cancel appointments.
- View and update personal profile.

### 🩺 Doctor Dashboard
- Dedicated doctor authentication.
- View scheduled appointments.
- Manage appointment status.
- Track earnings.
- Update professional profile.

### 🛡️ Admin Dashboard
- Dedicated admin authentication.
- Manage doctor profiles.
- Add new doctors.
- View and manage all appointments.
- Monitor platform activity through dashboard statistics.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | Token-based authentication |
| API Communication | REST APIs, Axios |
| Media Management | Cloudinary |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
MediNova/
│
├── admin/                  # Admin & Doctor Dashboard
│   ├── src/
│   └── package.json
│
├── backend/                # Backend API
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── clientside/             # Patient Frontend
│   ├── src/
│   └── package.json
│
├── .gitignore
├── LICENSE
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/WaziaZainab/MediNova.git
cd MediNova
```

### 2. Install Dependencies

Install dependencies separately in all three folders:

```bash
cd backend
npm install

cd ../clientside
npm install

cd ../admin
npm install
```

### 3. Configure Environment Variables

Create the required `.env` files in the backend and frontend directories.

Configure the database connection, API URLs, authentication secrets, and Cloudinary credentials according to the application's configuration.

**Important:** Never upload environment files or private credentials to GitHub.

### 4. Run the Application

Start the backend:

```bash
cd backend
node server.js
```

Start the patient frontend in a separate terminal:

```bash
cd clientside
npm run dev
```

Start the admin dashboard in another terminal:

```bash
cd admin
npm run dev
```

## 🎨 Project Highlights

- Three-role architecture for patients, doctors, and administrators.
- Dedicated dashboards for healthcare management.
- Responsive user interfaces.
- Organized backend using routes, controllers, models, and middleware.
- Centralized database integration.

## 👩‍💻 Author

**Wazia Zainab**

- GitHub: [@WaziaZainab](https://github.com/WaziaZainab)

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <strong>MediNova — Modern Care. Connected to You.</strong>
</p>

