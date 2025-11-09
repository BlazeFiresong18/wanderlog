# Fix "Invalid Token" Error

If you're seeing "Invalid or expired token" errors, your browser has an old token stored. Here's how to fix it:

## Quick Fix

1. **Open your browser's Developer Console** (Press F12)
2. **Go to the Console tab**
3. **Run this command:**
   ```javascript
   localStorage.clear()
   ```
4. **Refresh the page** (F5)
5. **Login again**

## Alternative: Clear via Browser Settings

1. Open browser settings
2. Clear browsing data
3. Select "Cookies and site data" and "Cached images and files"
4. Clear data for the last hour
5. Refresh the page and login again

## Why This Happens

The token signature error occurs when:
- The JWT_SECRET in the backend `.env` file changed
- The backend was restarted with a different secret
- You have an old token from before the server was configured

## Prevention

The app now automatically:
- Clears invalid tokens when detected
- Redirects to login page when token expires
- Shows a helpful message when session expires

After clearing your token and logging in again, everything should work!

