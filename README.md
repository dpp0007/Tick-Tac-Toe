# � Modern Tic Tac Toe Arena

<div align="center">

![Tic Tac Toe Banner](https://img.shields.io/badge/Game-Tic%20Tac%20Toe-blue?style=for-the-badge&logo=gamepad)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-4.5.14-646CFF?style=for-the-badge&logo=vite)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4.7.2-010101?style=for-the-badge&logo=socketdotio)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.0-06B6D4?style=for-the-badge&logo=tailwindcss)

**A modern, feature-rich Tic Tac Toe game with stunning animations, multiplayer support, and mobile-first design.**

[🎮 Play Now](#getting-started) • [📱 Mobile Optimized](#mobile-features) • [🚀 Features](#features) • [⚡ Quick Start](#installation)

</div>

---

## ✨ Features

### � **Multiple Game Modes**
- **🏠 Local Multiplayer** - Play with friends on the same device
- **🤖 AI Opponent** - Challenge AI with 3 difficulty levels (Easy, Medium, Hard)
- **🌐 Online Multiplayer** - Play with friends over the internet using real-time Socket.IO connections

### 🎨 **Modern UI/UX**
- **🌗 Dark/Light Theme** - Seamless theme switching with system preference detection
- **✨ Smooth Animations** - Powered by Framer Motion for fluid transitions
- **🎵 Sound Effects** - Interactive audio feedback with toggle control
- **📱 Mobile-First Design** - Fully responsive across all device sizes
- **🏆 Score tracking** - Persistent scoreboard with local storage

### 🔧 **Advanced Features**
- **⚡ Real-time Multiplayer** - Instant game synchronization
- **🎯 Custom Logo Animation** - Unique animated SVG logo with game elements
- **📊 Game Statistics** - Win/loss/draw tracking across sessions
- **🔄 Auto-dismissing Notifications** - Smart toast notifications (3-second display)
- **🏃‍♂️ Hot Module Reload** - Lightning-fast development experience

---

## 📱 Mobile Features

<div align="center">
<img src="https://img.shields.io/badge/Mobile-First-green?style=for-the-badge" alt="Mobile First">
<img src="https://img.shields.io/badge/Touch-Optimized-blue?style=for-the-badge" alt="Touch Optimized">
<img src="https://img.shields.io/badge/Responsive-Design-purple?style=for-the-badge" alt="Responsive Design">
</div>

### 📲 **Mobile-Optimized Navigation**
- **👆 Touch-Friendly Back Button** - Prominent back navigation on mobile
- **📱 Responsive Header** - Adaptive layout for different screen sizes
- **🔍 Compact Controls** - Optimized theme and sound toggles for mobile
- **📖 Browser Back Button Support** - Proper navigation history handling

### 🎯 **Touch-Optimized Gameplay**
- **🎲 Large Touch Targets** - Easy-to-tap game cells and buttons
- **📐 Progressive Text Scaling** - Responsive typography (text-xs → sm:text-sm → md:text-base)
- **📏 Smart Spacing** - Mobile-first spacing with desktop enhancements
- **🎨 Proper Mobile Cards** - Appropriately sized containers for mobile screens

### 🔄 **Cross-Device Compatibility**
- **📱 iOS Safari** - Full compatibility with iOS devices
- **🤖 Android Chrome** - Optimized for Android browsers
- **💻 Desktop PWA** - Can be installed as a Progressive Web App
- **🔄 Network Play** - Mobile devices can join desktop games seamlessly

---

## 🛠️ Technology Stack

### Frontend
- **⚛️ React 18.2** - Modern React with hooks and context
- **⚡ Vite 4.5** - Next-generation frontend tooling
- **🎨 TailwindCSS 3.3** - Utility-first CSS framework
- **✨ Framer Motion 10** - Production-ready motion library
- **🎵 Custom Sound Hook** - React hook for game audio management

### Backend
- **🟢 Node.js** - JavaScript runtime
- **🔌 Socket.IO 4.7** - Real-time bidirectional event-based communication
- **🌐 Express.js** - Fast, unopinionated web framework
- **🔒 CORS** - Cross-Origin Resource Sharing support

### Development Tools
- **📦 npm/pnpm** - Package management
- **🔧 ESLint** - Code linting and formatting
- **🎯 Hot Reload** - Development server with instant updates
- **🏗️ Modern Build System** - Optimized production builds

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v16.0 or higher)
- **npm** or **pnpm** (latest version)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/tic-tac-toe-arena.git
   cd tic-tac-toe-arena
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   
   # Install server dependencies
   cd ../server
   npm install
   ```

3. **Start the development servers**

   **Option 1: Start both servers simultaneously (Recommended)**
   ```bash
   # From root directory
   npm start
   ```

   **Option 2: Start servers individually**
   ```bash
   # Terminal 1 - Start backend server
   cd server
   npm start
   # Server runs on http://localhost:3001
   
   # Terminal 2 - Start frontend server
   cd client
   npm run dev
   # Client runs on http://localhost:5173
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)
   - For mobile testing on same network: `http://[your-ip]:5173`

---

## � Game Modes Guide

### 🏠 Local Multiplayer
- **Two players** take turns on the same device
- **Perfect for** face-to-face gaming
- **Features**: Instant gameplay, score tracking, smooth animations

### 🤖 AI Opponent
- **Three difficulty levels**:
  - **🟢 Easy** - Random moves with some strategy
  - **🟡 Medium** - Balanced gameplay with smart moves
  - **🔴 Hard** - Minimax algorithm with optimal play
- **Features**: Thinking indicators, difficulty selection, adaptive AI

### 🌐 Online Multiplayer
- **Real-time gameplay** using Socket.IO
- **Room-based system** with unique room codes
- **Features**:
  - Create or join game rooms
  - 6-character room codes for easy sharing
  - Real-time move synchronization
  - Connection status indicators
  - Automatic reconnection handling

---

## 🎨 Customization

### 🌈 Themes
The game supports both light and dark themes with:
- **System preference detection**
- **Manual theme switching**
- **Persistent theme selection**
- **Smooth transition animations**

### 🔊 Audio
- **Toggle sound effects** on/off
- **Win/draw/click sounds**
- **Persistent audio preferences**
- **Mobile-optimized audio controls**

### 🏆 Scoring
- **Win/Loss/Draw tracking**
- **Persistent across sessions**
- **Reset functionality**
- **Visual score indicators**

---

## 📱 Mobile Testing

### Local Testing
1. **Start development servers**
2. **Open browser dev tools** (F12)
3. **Enable device simulation** (Ctrl+Shift+M)
4. **Test different screen sizes**:
   - iPhone SE (375px)
   - iPhone 12 (390px)
   - iPad (768px)
   - iPad Pro (1024px)

### Network Testing
1. **Find your local IP address**:
   ```bash
   # Windows
   ipconfig
   
   # macOS/Linux
   ifconfig
   ```
2. **Connect mobile device** to same WiFi network
3. **Navigate to** `http://[your-ip]:5173`
4. **Test all features** on actual mobile device

---

## 🔧 Development

### Project Structure
```
tic-tac-toe-arena/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── contexts/        # React contexts
│   │   ├── hooks/           # Custom hooks
│   │   └── styles/          # CSS files
│   ├── public/              # Static assets
│   └── package.json
├── server/                  # Node.js backend
│   ├── index.js             # Server entry point
│   └── package.json
└── README.md
```

### Available Scripts

**Root directory:**
- `npm start` - Start both client and server
- `npm run client` - Start only client
- `npm run server` - Start only server

**Client directory:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

**Server directory:**
- `npm start` - Start server
- `npm run dev` - Start server with nodemon

---

## 🚀 Deployment

### Deploy on Render (Recommended)

Render offers free hosting for both frontend and backend services. Here's a complete step-by-step guide:

#### 🔧 **Prerequisites**
- ✅ [GitHub account](https://github.com)
- ✅ [Render account](https://render.com) (free tier available)
- ✅ Your project pushed to GitHub repository

---

#### 📤 **Step 1: Prepare Your Repository**

1. **Initialize Git (if not already done)**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/yourusername/tic-tac-toe-arena.git
   git push -u origin main
   ```

---

#### 🖥️ **Step 2: Deploy Backend Server**

1. **Log in to [Render](https://render.com)**

2. **Create New Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select your repository

3. **Configure Backend Service**:
   ```
   Name: tic-tac-toe-backend (or any name you prefer)
   Branch: main
   Root Directory: server
   Runtime: Node
   Build Command: npm install
   Start Command: npm start
   ```

4. **Add Environment Variables**:
   - Go to "Environment" tab
   - Add the following variables:
   ```
   NODE_ENV = production
   FRONTEND_URL = https://your-frontend-app.onrender.com
   ```
   *(Replace with your actual frontend URL after deploying)*

5. **Deploy**:
   - Click "Create Web Service"
   - Wait for deployment to complete
   - **Save your backend URL**: `https://your-backend-app.onrender.com`

---

#### 🌐 **Step 3: Deploy Frontend**

1. **Create New Static Site**:
   - Click "New +" → "Static Site"
   - Connect the same GitHub repository

2. **Configure Frontend Service**:
   ```
   Name: tic-tac-toe-frontend
   Branch: main
   Root Directory: client
   Build Command: npm install && npm run build
   Publish Directory: dist
   ```

3. **Add Environment Variables**:
   - Go to "Environment" tab
   - Add:
   ```
   VITE_SERVER_URL = https://your-backend-app.onrender.com
   ```
   *(Use the backend URL from Step 2)*

4. **Deploy**:
   - Click "Create Static Site"
   - Wait for deployment to complete

---

#### 🔄 **Step 4: Update Backend CORS**

1. **Update Backend Environment**:
   - Go to your backend service on Render
   - Navigate to "Environment" tab
   - Update `FRONTEND_URL` with your actual frontend URL:
   ```
   FRONTEND_URL = https://your-frontend-app.onrender.com
   ```

2. **Trigger Redeploy**:
   - Go to "Manual Deploy" and click "Clear build cache & deploy"

---

#### ✅ **Step 5: Test Your Deployment**

1. **Open your frontend URL**: `https://your-frontend-app.onrender.com`
2. **Test all game modes**:
   - ✅ Local Multiplayer
   - ✅ AI Opponent
   - ✅ Online Multiplayer (create/join rooms)
3. **Test mobile responsiveness**
4. **Verify real-time multiplayer functionality**

---

#### 🚨 **Common Issues & Solutions**

**Issue: CORS Error**
```
Solution: Ensure FRONTEND_URL environment variable is set correctly in backend
```

**Issue: Build Failures**
```
Solution: Check Node.js version compatibility (requires Node 16+)
```

**Issue: Socket Connection Failed**
```
Solution: Verify VITE_SERVER_URL points to your backend service
```

**Issue: 404 on Refresh**
```
Solution: Add _redirects file to client/public/ with: /* /index.html 200
```

---

### Alternative Deployment Options

#### Frontend Deployment (Vercel/Netlify)
1. **Build the client**:
   ```bash
   cd client
   npm run build
   ```
2. **Deploy the `dist` folder** to your hosting platform

#### Backend Deployment (Railway/Heroku)
1. **Deploy the server folder** to your hosting platform
2. **Set environment variables**:
   ```
   NODE_ENV=production
   PORT=3001
   FRONTEND_URL=https://your-frontend-domain.com
   ```

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** and test thoroughly
4. **Commit your changes**: `git commit -m 'Add amazing feature'`
5. **Push to the branch**: `git push origin feature/amazing-feature`
6. **Open a Pull Request**

### Contribution Guidelines
- **Follow existing code style**
- **Add tests for new features**
- **Update documentation as needed**
- **Test on both desktop and mobile**
- **Ensure all game modes work correctly**

---

## � Troubleshooting

### Common Issues

**🔌 Connection Issues**
- Ensure both client and server are running
- Check if ports 3001 (server) and 5173 (client) are available
- Verify CORS settings for cross-origin requests

**📱 Mobile Issues**
- Clear browser cache and reload
- Check if JavaScript is enabled
- Test on different mobile browsers
- Verify network connectivity for online play

**🎮 Game Issues**
- Refresh the page to reset game state
- Check browser console for error messages
- Ensure localStorage is available and not full

**🔊 Audio Issues**
- Check if sound is enabled in game settings
- Verify browser audio permissions
- Test with different browsers

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **React Team** - For the amazing React framework
- **Framer Motion** - For beautiful animations
- **TailwindCSS** - For utility-first styling
- **Socket.IO** - For real-time communication
- **Vite** - For lightning-fast development

---

<div align="center">

**Built with ❤️ for the gaming community**

[⬆ Back to Top](#-modern-tic-tac-toe-arena)

</div>