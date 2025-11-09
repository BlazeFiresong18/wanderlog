# 🚀 Quick Start Guide

Get WanderLog running in 5 minutes!

## Prerequisites Check

- ✅ Node.js installed (v14+)
- ✅ MySQL installed and running
- ✅ npm or yarn installed

## Step 1: Backend Setup (2 minutes)

```bash
cd wanderlog/backend
npm install
```

Create `.env` file:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
JWT_SECRET=wanderlog_secret_key
PORT=5000
```

Start backend:
```bash
npm start
```

You should see:
```
✅ Database and tables initialized successfully!
🚀 WanderLog backend server running on http://localhost:5000
```

## Step 2: Frontend Setup (2 minutes)

Open a **new terminal**:

```bash
cd wanderlog/frontend
npm install
npm start
```

The browser will open at `http://localhost:3000`

## Step 3: Create Account & Post (1 minute)

1. Click **Sign Up** → Create account
2. Click **Write** → Create your first post
3. Upload an image, add content, publish!

## 🎉 You're Done!

Your travel blog is now running! Share your adventures with the world.

## Need Help?

- Check `SETUP.md` for detailed instructions
- Check `README.md` for feature documentation
- Verify MySQL is running: `mysql -u root -p`

Happy Traveling! ✈️

