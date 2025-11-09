# 🚀 WanderLog Setup Guide

Follow these steps to get WanderLog up and running on your machine.

## Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- **npm** or **yarn** (comes with Node.js)

## Step 1: Clone or Navigate to Project

```bash
cd wanderlog
```

## Step 2: Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file:**
Create a file named `.env` in the `backend` directory with the following content:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
JWT_SECRET=wanderlog_secret_key_change_in_production
PORT=5000
```

**Important:** Replace `your_mysql_password_here` with your actual MySQL root password. If you don't have a password set, leave it empty: `DB_PASSWORD=`

4. **Start MySQL:**
Make sure MySQL is running on your system.

5. **Start the backend server:**
```bash
npm start
```

The server will:
- Automatically create the `wanderlog_db` database
- Create all required tables
- Start the server on `http://localhost:5000`

You should see:
```
✅ Database and tables initialized successfully!
🚀 WanderLog backend server running on http://localhost:5000
```

## Step 3: Frontend Setup

1. **Open a new terminal window** and navigate to frontend directory:
```bash
cd wanderlog/frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

The frontend will automatically open in your browser at `http://localhost:3000`

## Step 4: Verify Installation

1. **Backend is running:**
   - Visit `http://localhost:5000/api/health`
   - You should see: `{"status":"OK","message":"WanderLog API is running"}`

2. **Frontend is running:**
   - Visit `http://localhost:3000`
   - You should see the WanderLog home page

## Step 5: Create Your First Account

1. Click **Sign Up** in the navigation bar
2. Fill in your details (username, email, password)
3. Click **Sign Up**
4. You'll be automatically logged in

## Step 6: Create Your First Post

1. Click **Write** in the navigation bar (after logging in)
2. Fill in the post details:
   - Title
   - Content
   - Category (optional)
   - Upload an image (optional)
   - Add tags (comma-separated)
3. Click **Publish Post**

## Troubleshooting

### Database Connection Error

**Error:** `Connection failed: Access denied for user 'root'@'localhost'`

**Solution:**
1. Check your MySQL password in the `.env` file
2. Verify MySQL is running: `mysql -u root -p`
3. If MySQL is not running, start it:
   - **Windows:** Start MySQL service from Services
   - **macOS:** `brew services start mysql`
   - **Linux:** `sudo systemctl start mysql`

### Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
1. Change the port in `backend/.env`: `PORT=5001`
2. Update `frontend/src/utils/api.js`: Change `http://localhost:5000` to `http://localhost:5001`

### Image Upload Fails

**Error:** `Upload failed`

**Solution:**
1. Check that the `backend/uploads/` directory exists
2. Verify file size is less than 5MB
3. Check that the file is an image format (JPEG, PNG, etc.)

### CORS Errors

**Error:** `CORS policy: No 'Access-Control-Allow-Origin' header`

**Solution:**
1. Verify backend CORS configuration in `backend/index.js`
2. Check that frontend URL matches the CORS origin
3. Ensure backend is running on the correct port

### Module Not Found

**Error:** `Cannot find module 'xxx'`

**Solution:**
1. Delete `node_modules` folder
2. Delete `package-lock.json` file
3. Run `npm install` again

## Development Tips

### Backend Development

- Use `npm run dev` (if nodemon is installed) for auto-restart on file changes
- Check server logs in the terminal for debugging
- API endpoints are available at `http://localhost:5000/api/*`

### Frontend Development

- The React app will auto-reload on file changes
- Check browser console for errors
- Use React Developer Tools for debugging

### Database Management

- Use MySQL Workbench or phpMyAdmin to view database
- Database name: `wanderlog_db`
- All tables are created automatically on server start

## Next Steps

- Explore the codebase
- Customize the design
- Add new features
- Deploy to production

## Support

If you encounter any issues, check:
1. MySQL is running
2. Database credentials are correct
3. Ports 3000 and 5000 are available
4. All dependencies are installed

Happy coding! 🚀

