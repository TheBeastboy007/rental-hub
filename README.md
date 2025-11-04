# RentalHub - Vehicle Rental Platform

A full-stack web application for vehicle rental services built with React and Node.js.

## 🚀 Features

- **User Authentication**: Sign up and login functionality with JWT tokens
- **Vehicle Fleet**: Browse available vehicles for rent
- **Responsive Design**: Modern UI built with React and Bootstrap
- **User Management**: Secure user authentication and authorization
- **API Integration**: RESTful API with Express.js backend

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (v6 or higher) or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "RentalHub -  Mw"
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

5. **Set up environment variables**

   Create a `.env` file in the `backend` directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/rentalhub
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   ```

   For production, use MongoDB Atlas or your preferred MongoDB hosting service.

## 🚀 Running the Application

### Development Mode

Run both frontend and backend concurrently:
```bash
npm run dev
```

This will start:
- Frontend server on `http://localhost:3000`
- Backend server on `http://localhost:5000`

### Run Separately

**Frontend only:**
```bash
npm run client
# or
cd frontend && npm start
```

**Backend only:**
```bash
npm run server
# or
cd backend && node server.js
```

## 📁 Project Structure

```
RentalHub -  Mw/
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js    # Authentication middleware
│   ├── models/
│   │   └── User.js              # User model
│   ├── routes/
│   │   └── auth.js              # Authentication routes
│   └── server.js                # Express server setup
├── frontend/
│   ├── public/                  # Static files
│   ├── src/
│   │   ├── Components/          # React components
│   │   ├── Pages/               # Page components
│   │   ├── images/              # Image assets
│   │   ├── App.js               # Main App component
│   │   └── index.js             # Entry point
│   └── package.json
├── .gitignore
├── package.json                 # Root package.json
└── README.md
```

## 🛣️ API Routes

- `POST /api/signup` - User registration
- `POST /api/login` - User login

## 🔧 Technologies Used

### Frontend
- React 18.2.0
- React Router DOM 6.30.1
- Axios 1.11.0
- Bootstrap CSS

### Backend
- Node.js
- Express 5.1.0
- MongoDB / Mongoose 8.17.0
- JWT (jsonwebtoken) 9.0.2
- bcrypt 6.0.0
- CORS 2.8.5
- dotenv 17.2.1

## 📝 Available Scripts

In the project root:

- `npm run dev` - Run both frontend and backend concurrently
- `npm run client` - Run frontend development server
- `npm run server` - Run backend server

In the frontend directory:

- `npm start` - Start React development server
- `npm run build` - Build for production
- `npm test` - Run tests

## 🔒 Security Notes

- Never commit `.env` files to version control
- Use strong JWT secrets in production
- Implement proper password hashing (already using bcrypt)
- Use HTTPS in production
- Implement rate limiting for API endpoints

## 📄 License

ISC

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

For questions or support, please open an issue in the repository.

---

**Note**: Make sure MongoDB is running before starting the backend server.
