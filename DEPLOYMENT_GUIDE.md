# IncogniTalk: Launch Guide

Your application code is completely overhauled and 100% ready to be deployed to the internet. Because we replaced the local SQLite file with a **MongoDB** scaleable architecture, your data will persist securely across server restarts.

This guide will walk you through exactly how to get your `incognitalk.vercel.app` link.

---

> [!IMPORTANT]
> **Push your code to GitHub first.** You will need to upload this `app` folder to a new GitHub repository so platforms like Vercel and Render can read and deploy your code.

## 1. Get Your Free Cloud Database (MongoDB)
Since you are deploying the backend on a remote server, it needs a real database to talk to.
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Create a free account and choose **Create a Free Cluster (M0)**.
3. Setup a Database User and password.
4. Go to **Network Access** and select "Allow access from anywhere" (`0.0.0.0/0`).
5. Click **Connect -> Connect your application**.
6. **Copy your Connection String** (it starts with `mongodb+srv://...`). You will need this later!

## 2. Deploy the Backend (Render.com)
The backend manages the AI filter, database writing, and rate limiting.
1. Go to [Render.com](https://render.com/) and create a free account.
2. Click **New +** and select **Web Service**.
3. Connect your GitHub account and select your repository.
4. **Root Directory**: Type exactly `backend`
5. **Build Command**: `npm install`
6. **Start Command**: `node server.js`
7. Expand "Advanced" to find **Environment Variables**:
   - Key: `MONGODB_URI` | Value: *(Paste your MongoDB connection string here)*
8. Click **Create Web Service**. 
9. Render will give you a live URL when it finishes building (e.g., `https://incognitalk-api.onrender.com`). **Copy this URL**.

## 3. Deploy the Dashboard (Vercel.com)
The frontend is where your users actually go to view their Dashboard and share their links.
1. Go to [Vercel.com](https://vercel.com) and click **Add New Project**.
2. Select your GitHub repository. 
3. Under **Framework Preset**, select **Vite**.
4. Set the **Root Directory** to exactly `frontend`.
5. Open the **Environment Variables** section:
   - Key: `VITE_API_URL` | Value: *(Paste the Render backend URL you copied earlier, e.g., `https://incognitalk-api.onrender.com/api` - remember to add `/api` to the end!)*
6. Click **Deploy**.

## 🎉 You're Live!
Vercel will give you a master URL instantly (e.g., `https://incognitalk.vercel.app`). 

Because we engineered `config.js` to automatically utilize `window.location.origin`, your "Copy Share Link" buttons in the Dashboard will instantly generate perfect, working urls based on your new live domain! Share it everywhere.
