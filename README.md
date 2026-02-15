# Smart Bookmark App

A real-time bookmark manager built using **Next.js (App Router)**, **Supabase**, and **Tailwind CSS**.

---

## 🚀 Live Demo
https://smart-bookmark-app.vercel.app

---

## 📌 Features

- Google OAuth Authentication (No email/password)
- Add bookmarks (URL + Title)
- Private bookmarks per user
- Real-time sync across multiple tabs
- Delete bookmarks
- Secure database with Row Level Security (RLS)
- Deployed on Vercel

---

## 🛠 Tech Stack

- Next.js (App Router)
- Supabase (Auth, Database, Realtime)
- Tailwind CSS
- Vercel

---

## 🔐 Authentication

Google login is handled using Supabase Auth.

Each user:
- Can only see their own bookmarks
- Cannot access other users' data

Row Level Security (RLS) is enabled to protect user data.

---

## ⚡ Real-Time Functionality

Supabase Realtime is used to:

- Listen for INSERT events
- Listen for DELETE events
- Update UI instantly without refresh

If two tabs are open and a bookmark is added in one tab, it appears immediately in the second tab.

---

## 🗄 Database Structure

Table: bookmarks

Columns:
- id (uuid, primary key)
- user_id (uuid, references auth.users)
- title (text)
- url (text)
- created_at (timestamp)

---

## 🧠 Problems Faced & Solutions

### 1️⃣ Realtime not syncing between tabs
**Problem:** Bookmarks were not updating automatically.  
**Solution:**  
- Enabled Realtime in Supabase table settings  
- Used supabase.channel() subscription  
- Refetched data after event trigger  

### 2️⃣ Google OAuth redirect issue after deployment
**Problem:** Login was failing on Vercel.  
**Solution:**  
- Added Vercel URL to Supabase Redirect URLs  
- Added environment variables in Vercel dashboard  

### 3️⃣ RLS blocking data access
**Problem:** Insert and select operations were failing.  
**Solution:**  
Created proper RLS policies:
- SELECT policy for authenticated users  
- INSERT policy with user_id = auth.uid()  
- DELETE policy for own records only  

---

## 🧪 Run Locally

```bash
git clone https://github.com/pratikshakubyal/smart-bookmark-app.git
cd smart-bookmark-app
npm install
npm run dev
```

After running the development server, open in your browser:

http://localhost:3000

⚠️ Note: `localhost:3000` works only on your local machine when the server is running.  
It will not work if clicked directly from GitHub.

---

## 👩‍💻 Author

Pratiksha Kubyal  
GitHub: https://github.com/pratikshakubyal
