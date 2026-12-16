# Student Attendance Tracker

Simple attendance tracker: React + Tailwind CSS (frontend), Node.js + Express + MongoDB (backend).

## Features
- Class Management: class create / edit / delete
- Admin Panel (password: `321020`): students add / edit / delete, attendance mark, attendance history edit
- Student View: class + roll number se attendance, present / absent / %

## Run
MongoDB chalu hona chahiye (`mongodb://127.0.0.1:27017`).

```
cd backend
npm install
npm start
```

```
cd frontend
npm install
npm run dev
```

Browser: http://localhost:5173

## Vercel Deploy
1. MongoDB Atlas (free) pe cluster banao, connection string copy karo
   (Network Access me `0.0.0.0/0` allow karo)
2. vercel.com pe GitHub se login karo → **Add New → Project** → ye repo import karo
3. **Environment Variables** me daalo: `MONGO_URL` = Atlas wali connection string
4. **Deploy** dabao (baaki settings `vercel.json` se apne aap aa jayengi)
