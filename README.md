Link Saver + Auto-Summary
A full-stack bookmark manager with automatic summaries using the Jina AI API.

✨ Features
User Auth: Sign up and log in with email/password (JWT-based)

Save Bookmarks: Store URLs with titles and favicons

AI Summaries: Summarize links automatically using Jina AI

Tagging: Add custom tags to organize your bookmarks

Drag & Drop: Reorder bookmarks with ease

Dark Mode: Switch between light and dark themes

Responsive Design: Works smoothly on both mobile and desktop

Real-Time Feedback: Instant UI updates after every action

🧰 Tech Stack
Frontend: Next.js 14, React 18, TypeScript

Backend: Next.js API Routes

Database: MongoDB

Authentication: JWT + bcrypt

Styling: Tailwind CSS

Components: Headless UI, Heroicons

Notifications: react-hot-toast

⚙️ Setup Instructions
Prerequisites
Node.js v18+

MongoDB (local or cloud)

npm or yarn

1. Clone the Repo
bash
Copy
Edit
git clone <repository-url>
cd bookmark
2. Install Dependencies
bash
Copy
Edit
npm install
3. Configure Environment Variables
Copy the example config:

bash
Copy
Edit
cp env.example .env.local
Then update .env.local:

env
Copy
Edit
MONGODB_URI=mongodb://localhost:27017/bookmarks
JWT_SECRET=your-super-secret-jwt-key
NEXTAUTH_SECRET=your-nextauth-secret-key
NEXTAUTH_URL=http://localhost:3000
4. Optional: Run Migration Script
If you already have data and want to add bookmark order fields:

bash
Copy
Edit
npm run migrate
5. Start the Dev Server
bash
Copy
Edit
npm run dev
Visit http://localhost:3000

📡 API Endpoints
Auth
POST /api/v1/auth/register → Register a new user

POST /api/v1/auth/login → Login and receive a JWT

Bookmarks
GET /api/v1/bookmarks → Fetch bookmarks (supports tag filters)

POST /api/v1/bookmarks → Save a new bookmark

DELETE /api/v1/bookmarks/[id] → Delete a bookmark

PUT /api/v1/bookmarks/reorder → Reorder saved bookmarks

🚀 How to Use
Register or Log In to get started

Add a Bookmark with optional tags

The app automatically pulls the title and favicon

A short summary is fetched using Jina AI

Reorder bookmarks via drag-and-drop

Use the tag filter to organize your list

Delete unwanted bookmarks anytime

Toggle dark/light mode from the UI

🤖 Jina AI Summary Integration
No API key required

Summary endpoint format:

ruby
Copy
Edit
https://r.jina.ai/http://<URL_ENCODED_TARGET>
Approx. 60 requests/hour per IP

If summary fails, app shows a fallback message

📁 Project Structure
bash
Copy
Edit
bookmark/
├── app/
│   ├── api/v1/          # API routes
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Homepage
├── components/          # Reusable components
│   ├── AuthForm.tsx
│   ├── BookmarkCard.tsx
│   ├── BookmarkForm.tsx
│   ├── Dashboard.tsx
│   ├── Header.tsx
│   └── TagFilter.tsx
├── contexts/
│   └── AuthContext.tsx
├── lib/
│   ├── auth.ts
│   ├── mongodb.ts
│   └── summary.ts
├── types/
│   └── index.ts
└── package.json
🧪 Development Commands
bash
Copy
Edit
npm run dev     # Start dev server
npm run build   # Build for production
npm run start   # Start prod server
npm run lint    # Run ESLint
🗃️ MongoDB Setup
Install MongoDB locally or use MongoDB Atlas

Create a database called bookmarks

The app will automatically create users and bookmarks collections

🚢 Deployment
Run build:

bash
Copy
Edit
npm run build
Add your env vars on the hosting platform

Deploy using Vercel, Netlify, or another provider

🤝 Contributing
Fork the repo

Create a new branch (git checkout -b feature/xyz)

Commit your changes

Push and open a PR