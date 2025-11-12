# InstantDB Authentication Guide

## Overview
This app uses **InstantDB Magic Code Authentication** - a passwordless authentication system that sends a 6-digit verification code to users' email addresses.

## How It Works

### 1. **User Sign In Flow**
```
User enters email → Sends magic code → User receives 6-digit code → Enters code → Authenticated ✅
```

### 2. **Implementation Details**

#### **Send Magic Code**
```javascript
await db.auth.sendMagicCode({ email })
```
- Sends a 6-digit code to the user's email
- Code is valid for a limited time
- User receives email with the verification code

#### **Verify Code**
```javascript
await db.auth.signInWithMagicCode({ email, code })
```
- Verifies the 6-digit code
- Authenticates the user
- Returns user session

#### **Sign Out**
```javascript
await db.auth.signOut()
```
- Signs out the current user
- Clears the session

### 3. **Using Authentication in Components**

#### **Get Current User**
```javascript
const { user, isLoading, error } = db.useAuth()

if (user) {
  // User is authenticated
  console.log(user.email)
  console.log(user.id)
}
```

#### **Check Auth State**
```javascript
// PostButton.jsx example
const { user } = db.useAuth()

const handlePost = async () => {
  if (!user) {
    alert('Please sign in to post memes')
    return
  }
  
  // User is authenticated, proceed
  await db.transact(
    db.tx.memes[id()].update({
      userId: user.id,
      // ... other data
    })
  )
}
```

## Components Using Auth

### 1. **Auth Component** (`components/Auth.jsx`)
- Displays sign-in form when not authenticated
- Shows user info and sign-out button when authenticated
- Handles the magic code flow

### 2. **PostButton** (`components/PostButton.jsx`)
- Requires authentication to post memes
- Uses `user.id` to track meme ownership

### 3. **UpvoteButton** (`components/UpvoteButton.jsx`)
- Requires authentication to upvote
- Uses `user.id` to track who upvoted

### 4. **MemeCard** (`components/MemeCard.jsx`)
- Displays memes (no auth required)
- Upvote button requires auth

## Database Structure

### **Memes Table**
```javascript
{
  id: string,
  userId: string,        // Creator's user ID
  imageData: string,     // Base64 encoded image
  textElements: string,  // JSON string
  imageElements: string, // JSON string
  createdAt: number,     // Timestamp
  upvoteCount: number    // Count (legacy, use upvotes query)
}
```

### **Upvotes Table**
```javascript
{
  id: string,
  memeId: string,   // Reference to meme
  userId: string,   // User who upvoted
  createdAt: number // Timestamp
}
```

## Features

✅ **Passwordless Authentication** - No passwords to remember or manage
✅ **Email Verification** - 6-digit code sent to email
✅ **Secure** - Codes expire after a short time
✅ **User-Friendly** - Simple two-step process
✅ **Real-time Auth State** - Automatic updates across components
✅ **Protected Actions** - Post and upvote require authentication

## Testing Authentication

1. **Sign In**
   - Enter your email
   - Check your email for the 6-digit code
   - Enter the code
   - You're signed in!

2. **Post a Meme**
   - Must be signed in
   - Create meme in editor
   - Click "Post Meme"

3. **Upvote**
   - Must be signed in
   - Click upvote button on any meme

4. **Sign Out**
   - Click the "Sign Out" button in the navbar

## Configuration

### **InstantDB App ID**
Located in `lib/db/index.js`:
```javascript
const APP_ID = '1c033e1a-9b9e-4961-a1da-ed6e766a0b6d'
```

### **Email Setup**
InstantDB handles email delivery automatically. No additional configuration needed!

## Troubleshooting

### Code Not Arriving?
- Check spam folder
- Verify email is correct
- Wait 1-2 minutes
- Try resending

### Authentication Errors?
- Check console for detailed error messages
- Verify InstantDB app ID is correct
- Ensure internet connection is stable

### User Not Persisting?
- Check browser console for errors
- Clear browser cache and try again
- Verify InstantDB credentials

## Security Notes

- Magic codes expire after a short period
- Each code can only be used once
- User sessions are managed securely by InstantDB
- All authentication happens over HTTPS
- User IDs are unique and immutable

---

**Need Help?**
Visit [InstantDB Documentation](https://www.instantdb.com/docs/auth/magic-codes)

