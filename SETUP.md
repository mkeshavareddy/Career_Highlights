# Quick Setup Guide

## Prerequisites
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB installed and running, OR use MongoDB Atlas (cloud)

## Installation Steps

### 1. Install Dependencies

```bash
# Install root dependencies (backend)
npm install

# Install client dependencies (frontend)
cd client
npm install
cd ..
```

Or install all at once:
```bash
npm run install-all
```

### 2. Set Up MongoDB

**Option A: Local MongoDB**
- Install MongoDB locally
- Make sure MongoDB service is running
- Use connection string: `mongodb://localhost:27017/portfolio`

**Option B: MongoDB Atlas (Cloud - Recommended)**
- Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get your connection string
- Replace `<password>` with your actual password

### 3. Configure Environment

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=5000
NODE_ENV=development
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

### 4. Run the Application

**Development Mode (Recommended):**
```bash
npm run dev
```

This will start both:
- Backend server on http://localhost:5000
- Frontend React app on http://localhost:3000

**Or run separately:**

Terminal 1 - Backend:
```bash
npm run server
```

Terminal 2 - Frontend:
```bash
npm run client
```

### 5. Access the Portfolio

Open your browser and visit:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api/test

## Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:
- Change PORT in `.env` file
- For React, set PORT in `client/package.json` scripts

### MongoDB Connection Error
- Ensure MongoDB is running (if local)
- Check connection string in `.env`
- Verify network access (if using Atlas)

### Module Not Found Errors
- Delete `node_modules` folders
- Run `npm install` again
- Run `cd client && npm install`

## Production Build

```bash
# Build React app
npm run build

# Start production server
NODE_ENV=production npm start
```

## Next Steps

- Customize content in component files
- Update colors in `client/src/index.css`
- Deploy to hosting platform (Netlify, Vercel, Heroku, etc.)

Enjoy your professional portfolio! 🚀


