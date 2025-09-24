# 🚀 Render Deployment Checklist

## Pre-Deployment Setup

### ✅ Code Preparation
- [ ] All code committed and pushed to GitHub
- [ ] Frontend connects to backend via environment variable (`VITE_SERVER_URL`)
- [ ] Backend accepts dynamic CORS origin (`FRONTEND_URL`)
- [ ] Node.js version specified in package.json (`engines.node`)

### ✅ Repository Structure
```
tic-tac-toe-arena/
├── client/              # React frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env.example
├── server/              # Node.js backend  
│   ├── index.js
│   └── package.json
└── README.md
```

---

## Backend Deployment (Step 1)

### 🖥️ Render Web Service Configuration
```
Service Name: tic-tac-toe-backend
Repository: your-github-repo
Branch: main
Root Directory: server
Runtime: Node
Build Command: npm install
Start Command: npm start
```

### 🔧 Environment Variables
```
NODE_ENV = production
FRONTEND_URL = https://your-frontend-app.onrender.com
```

### ✅ Backend Checklist
- [ ] Service created and deployed successfully
- [ ] Health endpoint accessible: `/api/health`
- [ ] Backend URL saved: `https://your-backend-app.onrender.com`
- [ ] No build errors in logs

---

## Frontend Deployment (Step 2)

### 🌐 Render Static Site Configuration
```
Site Name: tic-tac-toe-frontend
Repository: same-github-repo
Branch: main
Root Directory: client
Build Command: npm install && npm run build
Publish Directory: dist
```

### 🔧 Environment Variables
```
VITE_SERVER_URL = https://your-backend-app.onrender.com
```

### ✅ Frontend Checklist
- [ ] Static site created and deployed
- [ ] Build completed without errors
- [ ] Frontend accessible in browser
- [ ] Environment variable correctly set

---

## Final Configuration (Step 3)

### 🔄 Update Backend CORS
1. [ ] Go to backend service → Environment
2. [ ] Update `FRONTEND_URL` with actual frontend URL
3. [ ] Trigger manual redeploy with cache clear

### ✅ Integration Testing
- [ ] Frontend loads without CORS errors
- [ ] Local multiplayer works
- [ ] AI opponent functions correctly  
- [ ] Online multiplayer connects successfully
- [ ] Room creation/joining works
- [ ] Real-time game sync functional
- [ ] Mobile responsiveness maintained
- [ ] Theme switching works
- [ ] Sound controls functional

---

## 🚨 Troubleshooting

### Common Issues

**❌ CORS Policy Error**
```bash
# Check browser console for:
Access to XMLHttpRequest at 'https://backend.onrender.com' from origin 'https://frontend.onrender.com' has been blocked by CORS policy
```
**✅ Solution**: Update `FRONTEND_URL` environment variable in backend

**❌ Build Failed**
```bash
# Check build logs for Node version issues
```
**✅ Solution**: Ensure Node.js 16+ specified in package.json

**❌ Socket Connection Error** 
```bash
# Check browser console for connection timeouts
```
**✅ Solution**: Verify `VITE_SERVER_URL` points to correct backend

**❌ 404 on Page Refresh**
```bash
# Static site returns 404 when refreshing non-root routes
```
**✅ Solution**: Add `_redirects` file to `client/public/`:
```
/* /index.html 200
```

---

## 📝 Deployment URLs Template

Fill this out during deployment:

```
🖥️  Backend Service: https://__________________.onrender.com
🌐  Frontend Site:   https://__________________.onrender.com

🔧 Environment Variables Set:
   Backend FRONTEND_URL: ✅ / ❌
   Frontend VITE_SERVER_URL: ✅ / ❌

🧪 Testing Complete:
   Local Game: ✅ / ❌
   AI Game: ✅ / ❌  
   Online Game: ✅ / ❌
   Mobile: ✅ / ❌
```

---

## 🎯 Success Criteria

Your deployment is successful when:

1. ✅ Frontend loads without errors
2. ✅ All three game modes function correctly
3. ✅ Online multiplayer creates/joins rooms
4. ✅ Real-time synchronization works
5. ✅ Mobile responsive design maintained
6. ✅ No CORS or connection errors
7. ✅ Game state persists correctly
8. ✅ Audio and theme controls work

---

**🎮 Happy Gaming! Your Tic Tac Toe Arena is now live! 🚀**