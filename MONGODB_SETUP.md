# MongoDB Atlas Setup Guide

This guide will help you connect your Global University Guidance Platform to MongoDB Atlas.

## 🚀 Step-by-Step Setup

### 1. Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"** or **"Sign Up"**
3. Sign up with:
   - Google account
   - GitHub account
   - Email address

### 2. Create a New Cluster

1. After signing in, click **"Build a Database"**
2. Choose the **FREE** plan (M0 Sandbox - 512MB)
3. Select **Cloud Provider** and **Region**:
   - Recommended: AWS / Mumbai (for India) or nearest region
4. **Cluster Name**: Keep default or change to `university-guidance`
5. Click **"Create Cluster"**

### 3. Configure Security

#### Create Database User:
1. Go to **Database Access** (left sidebar)
2. Click **"Add New Database User"**
3. Fill in:
   - **Username**: `university-admin` (or your preferred username)
   - **Password**: Create a strong password (save this!)
   - **Privileges**: Keep default "Read and write to any database"
4. Click **"Add User"**

#### Whititelist IP Address:
1. Go to **Network Access** (left sidebar)
2. Click **"Add IP Address"**
3. Select **"Allow Access from Anywhere"** (0.0.0.0/0)
   - OR add your specific IP for better security
4. Click **"Confirm"**

### 4. Get Connection String

1. Go to **Database** → **Clusters** → Click **"Connect"** on your cluster
2. Select **"Connect your application"**
3. Copy the connection string (it looks like this):
   ```
   mongodb+srv://<username>:<password>@cluster.mongodb.net/?retryWrites=true&w=majority
   ```

### 5. Update Environment Variables

Open your `.env` file and update it:

```env
MONGODB_URI=mongodb+srv://university-admin:YOUR_PASSWORD@cluster.mongodb.net/university-guidance?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_random
PORT=5000
```

**Important**: Replace `YOUR_PASSWORD` with the actual password you created in Step 3.

### 6. Install Dependencies and Start

```bash
# Install dependencies
npm install

# Seed the database with university data
node backend/seeder.js

# Start the server
npm start
```

## 🔧 Troubleshooting

### Common Issues:

#### 1. "Authentication Failed"
- Check username and password in connection string
- Ensure user has proper permissions
- Verify password doesn't contain special characters that need URL encoding

#### 2. "IP Not Whitelisted"
- Add your IP to Network Access
- Or use "Allow Access from Anywhere" (0.0.0.0/0)

#### 3. "Connection Timeout"
- Check if cluster is created and running
- Verify correct region selection
- Check internet connection

#### 4. "Database Not Found"
- The database will be created automatically when you seed data
- Make sure you run `node backend/seeder.js`

### Connection String Format:
```
mongodb+srv://USERNAME:PASSWORD@CLUSTER_NAME.mongodb.net/DATABASE_NAME?retryWrites=true&w=majority
```

## 🛡️ Security Best Practices

1. **Use Environment Variables**: Never hardcode credentials in code
2. **Strong Passwords**: Use complex passwords for database users
3. **IP Whitelisting**: Restrict access to specific IPs when possible
4. **Least Privilege**: Give users only necessary permissions
5. **Regular Updates**: Keep MongoDB drivers updated

## 📊 Verify Connection

After setup, you can verify by:

1. **Check Server Logs**: Look for "MongoDB connected successfully"
2. **Check Atlas Dashboard**: See connection activity
3. **Test API**: Use Postman or browser to test endpoints

## 🚀 Quick Start Commands

```bash
# 1. Install dependencies
npm install

# 2. Update .env file with your Atlas credentials
# (edit backend/.env)

# 3. Seed the database
node backend/seeder.js

# 4. Start the application
npm start

# 5. Open browser
# Go to http://localhost:5000
```

## 📞 Need Help?

If you face any issues:
1. Check MongoDB Atlas documentation
2. Verify your connection string format
3. Ensure cluster is running
4. Check network/firewall settings

---

**Your Global University Guidance Platform will be live with MongoDB Atlas!** 🎓
