# Full-Stack Task Management System

A robust Task Management application built with the MERN stack (Next.js, Node.js, Express, MongoDB). This project features secure JWT authentication, task CRUD operations, and profile management with Cloudinary integration.

## 🚀 Features
- **Authentication:** Secure Login/Signup with JWT and Bcrypt password hashing.
- **Task Management:** Create, Read, Update, and Delete tasks.
- **Profile:** User avatar upload and management via Cloudinary.
- **Responsive UI:** Built with Next.js (App Router) and Tailwind CSS.

## 🛠️ Tech Stack
- **Frontend:** Next.js, Tailwind CSS, Axios.
- **Backend:** Node.js, Express.js, MongoDB, Mongoose.
- **Media Storage:** Cloudinary.
- **Tools:** Postman for API testing.

---

## 📈 Scalability Note (Production Integration)
To scale this integration for a production environment, I would implement the following:

1. **Redis Caching:** Implement a Redis layer to cache frequently accessed tasks and user session data to reduce database load.
2. **Server-Side State Management:** Use `React Query` or `SWR` on the frontend for efficient data fetching, automatic revalidation, and caching.
3. **Database Optimization:** Add MongoDB indexing on `userId` and `email` fields to speed up query execution as the data grows.
4. **Rate Limiting:** Implement `express-rate-limit` on authentication and task creation endpoints to prevent brute-force and DDoS attacks.
5. **Load Balancing:** Deploy multiple instances of the backend using Nginx or AWS Elastic Load Balancing (ELB) to handle high traffic.

---

## 🛡️ Security Best Practices
- **JWT Security:** Tokens are stored securely and verified via middleware for all protected routes.
- **Environment Variables:** Sensitive data like MongoDB URI, JWT Secret, and Cloudinary keys are managed via `.env` files.
- **Data Validation:** Implemented backend validation to ensure only authorized users can modify or delete their own tasks.

## 📁 Project Structure
- `/client`: Frontend Next.js application.
- `/server`: Backend Express.js API.
- `postman_collection.json`: Exported API endpoints for testing.
- `logs.txt`: Server activity and request logs.

---

## ⚙️ Setup Instructions
1. **Server:** - `cd server`
   - `npm install`
   - Create `.env` with `MONGO_URI`, `JWT_SECRET`, and Cloudinary credentials.
   - `npm start`
2. **Client:**
   - `cd client`
   - `npm install`
   - `npm run dev`