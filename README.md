# Meme Generator - Full Stack App

A Next.js full-stack meme generator application with InstantDB integration. Users can create memes, post them to a shared feed, and upvote memes from other users.

## Features

- 📷 Upload image templates or your own images
- ✏️ Add multiple text elements with customizable colors and sizes
- 🖼️ Add image overlays
- 🖱️ Drag and drop positioning for text and images
- 📤 Post memes to the shared feed
- ⬆️ Upvote memes (multiple upvotes allowed per user)
- 👤 User authentication with magic link (6-digit verification code)
- 🔄 Real-time updates via InstantDB
- 💾 Download memes as PNG images
- 🎯 Full-resolution export

## Technology Stack

- Next.js 14 (App Router)
- React 18
- InstantDB (Database & Authentication)
- HTML5 Canvas API
- CSS3

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Usage

1. **Sign In**: Use the authentication form in the navbar to sign in with your email (magic link with 6-digit code)
2. **Create a Meme**: 
   - Navigate to the Editor page
   - Upload an image or select a template
   - Add text elements and customize them
   - Add image overlays if desired
   - Position elements by dragging them on the canvas
3. **Post Meme**: Click "Post Meme" to share your creation
4. **View Feed**: Navigate to the Feed page to see all posted memes
5. **Upvote**: Click the upvote button on any meme (you can upvote multiple times)
6. **Download**: Use the "Download Meme" button to save your meme locally

## Project Structure

```
app/
  ├── layout.tsx          # Root layout with providers
  ├── page.tsx            # Feed page (home)
  ├── editor/
  │   └── page.tsx        # Editor page
  └── providers.tsx       # InstantDB provider

components/
  ├── Auth.jsx            # Authentication component
  ├── Navbar.jsx          # Navigation component
  ├── ImageUpload.jsx     # Image upload component
  ├── MemeCanvas.jsx      # Canvas component
  ├── TextControls.jsx   # Text editing controls
  ├── ImageControls.jsx   # Image overlay controls
  ├── DownloadButton.jsx  # Download functionality
  ├── PostButton.jsx     # Post meme to database
  ├── MemeCard.jsx        # Meme display card
  └── UpvoteButton.jsx   # Upvote functionality

lib/
  └── db/
      ├── index.js        # InstantDB initialization
      └── schema.js       # Database schema

public/
  └── assets/             # Template images
```

## Build for Production

```bash
npm run build
npm start
```

The built files will be in the `.next` directory.

## Database Schema

- **memes**: Stores meme data (imageData as base64, textElements, imageElements, userId, createdAt, upvoteCount)
- **upvotes**: Stores upvote records (memeId, userId, createdAt)

## Authentication

The app uses InstantDB's built-in authentication with magic link. Users receive a 6-digit verification code via email to sign in.
