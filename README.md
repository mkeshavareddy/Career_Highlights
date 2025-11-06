# Professional Portfolio Website

A modern, creative portfolio website for Mudumal Keshava Reddy built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- ✨ Modern, responsive design with smooth animations
- 🎨 Creative UI with gradient effects and glassmorphism
- 📱 Fully responsive for all devices
- ⚡ Fast and optimized performance
- 🎯 Smooth scrolling navigation
- 📧 Contact form with backend integration
- 🌟 Showcases projects, experience, skills, and education

## Tech Stack

### Frontend
- React 18
- **Vite** (Fast build tool)
- Framer Motion (animations)
- React Icons
- Axios
- CSS3 with modern features

### Backend
- Node.js
- Express.js
- MongoDB & Mongoose
- CORS
- Dotenv

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Setup Instructions

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```
   
   Note: The project now uses **Vite** instead of Create React App for faster builds and better performance.

4. **Set up environment variables:**
   - Create a `.env` file in the root directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/portfolio
   PORT=5000
   NODE_ENV=development
   ```

5. **Start the development servers:**

   Option 1: Run both servers separately
   ```bash
   # Terminal 1 - Backend
   npm run server

   # Terminal 2 - Frontend (Vite dev server)
   npm run client
   ```

   Option 2: Run both with concurrently (recommended)
   ```bash
   npm run dev
   ```
   
   **Note:** Vite will start on `http://localhost:3000` by default (much faster than CRA!)

6. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Production Build

1. **Build the Vite app:**
   ```bash
   npm run build
   ```
   
   This creates an optimized build in `client/dist/` directory.

2. **Start the production server:**
   ```bash
   NODE_ENV=production npm start
   ```
   
   The server will serve the built files from `client/dist/`.

## Project Structure

```
├── client/
│   ├── index.html (Vite entry point)
│   ├── vite.config.js (Vite configuration)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Hero.js
│   │   │   ├── About.js
│   │   │   ├── Experience.js
│   │   │   ├── Projects.js
│   │   │   ├── Skills.js
│   │   │   ├── Education.js
│   │   │   ├── Contact.js
│   │   │   ├── Footer.js
│   │   │   └── TypedText.js
│   │   ├── App.jsx
│   │   └── main.jsx (Vite entry point)
│   └── package.json
├── server.js
├── package.json
└── README.md
```

## API Endpoints

- `GET /api/test` - Test API endpoint
- `POST /api/contact` - Submit contact form

## Customization

Update the following files to customize your portfolio:

- **Personal Information**: Update components in `client/src/components/` with your details
- **Colors**: Modify CSS variables in `client/src/index.css`
- **Content**: Edit component files to update experience, projects, skills, etc.

## Deployment

### Render.com (Recommended - Full Stack)
This project includes a `render.yaml` configuration file for easy deployment:

1. Push your code to GitHub
2. Connect your repository to Render
3. Render will automatically detect the `render.yaml` configuration
4. Set the `MONGODB_URI` environment variable in Render dashboard
5. Deploy!

**Important**: The build outputs to `client/dist/` directory (Vite default)

### Frontend Only (Netlify, Vercel, etc.)
1. Build the React app: `npm run build`
2. Deploy the `client/dist` folder (NOT `client/build`)
3. Set publish directory to: `client/dist`

### Backend (Heroku, Railway, etc.)
1. Set environment variables (MONGODB_URI, NODE_ENV=production)
2. Deploy the root directory
3. Update MongoDB connection string

## License

MIT License - feel free to use this template for your portfolio!

## Contact

Mudumal Keshava Reddy
- Email: reddykeshav807@gmail.com
- LinkedIn: [m-keshava-reddy](https://www.linkedin.com/in/m-keshava-reddy)
- GitHub: [mkeshavareddy](https://github.com/mkeshavareddy)

