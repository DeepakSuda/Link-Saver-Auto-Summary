# Link Saver + Auto-Summary

This is a personal bookmark manager where you can save links, tag them, and even get automatic summaries for the pages using the Jina AI API. Built with Next.js, MongoDB, and a bit of drag-and-drop magic.

---

## Features

- Email/password authentication with JWT  
- Save bookmarks with title, favicon, and optional tags  
- Automatic page summaries via Jina AI  
- Drag-and-drop support to reorder bookmarks  
- Filter bookmarks by tag  
- Dark mode toggle  
- Mobile-friendly and responsive  

---

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript  
- **Backend**: API Routes in Next.js  
- **Database**: MongoDB  
- **Auth**: JWT with bcrypt  
- **Styling**: Tailwind CSS  
- **UI Components**: Headless UI, Heroicons  
- **Toasts**: react-hot-toast  

---

## Getting Started

### Prerequisites

- Node.js 18+  
- MongoDB (local or Atlas)  

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/bookmark.git
cd bookmark
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Set Up Environment Variables

Copy the example environment config:

```bash
cp env.example .env.local
```

Edit `.env.local` with your own config:

```env
MONGODB_URI=mongodb://localhost:27017/bookmarks
JWT_SECRET=your-secret
NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=http://localhost:3000
```

---

### 4. Start the Development Server

```bash
npm run dev
```

Visit: [http://localhost:3000](http://localhost:3000)

---

## API Routes

### Auth

- `POST /api/v1/auth/register` → Register a new user  
- `POST /api/v1/auth/login` → Log in and receive JWT token  

### Bookmarks

- `GET /api/v1/bookmarks` → Fetch bookmarks (supports tag filter)  
- `POST /api/v1/bookmarks` → Save a new bookmark  
- `PUT /api/v1/bookmarks/reorder` → Update bookmark order  
- `DELETE /api/v1/bookmarks/:id` → Delete a bookmark  

---

## Summary Generation (Jina AI)

- Automatically generates summaries for saved URLs  
- API format used:  
  ```
  https://r.jina.ai/http://<target-url>
  ```
- No API key needed  
- Approx. 60 requests/hour per IP  
- Falls back gracefully on failure  

---

## Folder Structure

```
bookmark/
├── app/                # App directory (Next.js routing)
│   └── api/v1/         # API routes (auth, bookmarks)
├── components/         # UI components
├── contexts/           # React context (auth state)
├── lib/                # Utility logic (db, auth, summaries)
├── types/              # TypeScript types
├── public/             # Static assets
├── styles/             # Global styles (Tailwind)
└── .env.local          # Environment config
```

---

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start         # Start production server
npm run lint      # Run ESLint
```

---

## Deployment

1. Build the app:

```bash
npm run build
```

2. Set the environment variables on your hosting platform (Vercel, Netlify, etc.)

3. Deploy and you're good to go.

---

## License

MIT
