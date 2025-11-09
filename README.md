# 🗺️ WanderLog - Travel Blog Website

A full-stack travel blog platform where users can share their travel adventures with images, interact with posts through likes, favorites, ratings, and comments.

## ✨ Features

- ✅ **Image Upload** - Upload and share travel photos with posts
- ✅ **User Authentication** - Sign up, login, and user management
- ✅ **Post Management** - Create, view, and browse travel posts
- ✅ **Interactions** - Like, favorite, rate, and comment on posts
- ✅ **Dark/Light Mode** - Toggle theme with persistent preferences
- ✅ **Cookies** - Store user preferences and interactions
- ✅ **Search & Filter** - Search posts and filter by category
- ✅ **Reading Progress Bar** - Track reading progress on posts
- ✅ **Responsive Design** - Works on mobile, tablet, and desktop
- ✅ **Animations** - Smooth transitions with Framer Motion

## 🚀 Tech Stack

### Frontend
- React 18
- React Router DOM
- TailwindCSS
- Framer Motion
- Axios
- js-cookie
- React Toastify

### Backend
- Node.js
- Express.js
- MySQL2
- Multer (file uploads)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- cookie-parser

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd wanderlog/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secret_key_here
PORT=5000
```

4. Start the backend server:
```bash
npm start
```

The server will automatically:
- Create the `wanderlog_db` database if it doesn't exist
- Create all required tables
- Start the server on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd wanderlog/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will start on `http://localhost:3000`

## 🗄️ Database

The database is automatically created on backend startup. It includes the following tables:

- `users` - User accounts
- `posts` - Travel blog posts
- `likes` - Post likes
- `views` - Post views
- `ratings` - Post ratings
- `favorites` - User favorites
- `comments` - Post comments

## 📁 Project Structure

```
wanderlog/
├── backend/
│   ├── models/
│   │   ├── db.js
│   │   ├── userModel.js
│   │   └── postModel.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   └── upload.js
│   ├── uploads/
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── index.jsx
│   └── package.json
└── README.md
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Posts
- `GET /api/posts` - Get all posts (with optional category and search query)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts/add` - Create new post (requires authentication)
- `POST /api/posts/:id/like` - Like a post
- `POST /api/posts/:id/view` - Record view
- `POST /api/posts/:id/rate` - Rate a post
- `POST /api/posts/:id/favorite` - Favorite a post
- `GET /api/posts/:id/comments` - Get post comments
- `POST /api/posts/:id/comment` - Add comment (requires authentication)

### Upload
- `POST /api/upload` - Upload image (requires authentication)

### Dashboard
- `GET /api/posts/dashboard/liked` - Get user's liked posts
- `GET /api/posts/dashboard/favorited` - Get user's favorited posts
- `GET /api/posts/dashboard/rated` - Get user's rated posts

## 🎨 Features in Detail

### Image Upload
- Supports JPEG, PNG, and other image formats
- Maximum file size: 5MB
- Images stored in `/backend/uploads/`
- Images accessible via `/uploads/filename.jpg`

### Dark Mode
- Toggle between light and dark themes
- Preference saved in cookies
- Persists across sessions

### Cookies
- `theme` - Dark/light mode preference
- `userCookie` - Anonymous user identifier
- `liked_posts` - Array of liked post IDs
- `favorited_posts` - Array of favorited post IDs
- `viewed_posts` - Array of viewed post IDs

### Reading Progress Bar
- Fixed progress bar at the top of the page
- Shows reading progress on post pages
- Updates as user scrolls

## 🔒 Security

- Password hashing with bcryptjs
- JWT token authentication
- SQL injection protection with parameterized queries
- File upload validation
- CORS configuration

## 📝 Usage

1. **Sign Up** - Create a new account
2. **Login** - Sign in to your account
3. **Create Post** - Write and publish travel stories with images
4. **Explore** - Browse posts, search, and filter by category
5. **Interact** - Like, favorite, rate, and comment on posts
6. **Dashboard** - View your liked, favorited, and rated posts

## 🐛 Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Check database credentials in `.env` file
- Verify MySQL user has proper permissions

### Image Upload Fails
- Check file size (must be < 5MB)
- Verify file is an image format
- Ensure `uploads/` directory exists and is writable

### CORS Errors
- Verify backend CORS configuration
- Check frontend API URL in `utils/api.js`

### Invalid Token Error
See `CLEAR_TOKEN.md` for instructions on clearing invalid tokens.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**BlazeFiresong18**
- GitHub: [@BlazeFiresong18](https://github.com/BlazeFiresong18)

---

**Happy Traveling! ✈️🌍**
