<div align="center">

![Christmas Spin Wheel Banner](./assets/banner.jpg)

# 🎡 Christmas Spin Wheel

**An interactive holiday prize spin wheel & reward claim web application with real-time Firebase logging and VPS deployment support.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![PM2](https://img.shields.io/badge/PM2-2B037A?style=for-the-badge&logo=pm2&logoColor=white)](https://pm2.keymetrics.io/)

</div>

---

## ✨ Features

- **🎡 Interactive Spin Wheel Flow:** Smooth mobile-first festive UI with offer/gift claim routing (`?offer=` & `?name=` query parameter support).
- **🌗 Adaptive Light & Dark Mode:** Automatically adapts to system color preferences (`prefers-color-scheme`) with clean responsive styling.
- **🔥 Firebase Realtime Database Sync:** Stores submission records and public IP metadata directly to Firebase via REST API — accessible from any device.
- **📊 Built-in Log Viewer (`#logs`):** Access saved entries directly by appending `#logs` to the page URL, with live refresh and clear controls.
- **📄 One-Click `.txt` Export:** Download all formatted records instantly as `loging.txt`.
- **🔁 Custom Post-Submit Redirect:** Configurable redirect destination after form validation and data submission.
- **🚀 VPS Ready:** Lightweight Node.js hosting structure compatible with Oracle Cloud VPS and PM2 process management.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Responsive + Dark Mode), Vanilla JavaScript |
| **Backend / Hosting** | Node.js, Express, Oracle Cloud VPS, PM2 |
| **Database** | Firebase Realtime Database (REST API) |
| **Utilities** | `api.ipify.org` (Public IP lookup), Blob API (`.txt` export) |

---

## 📂 Project Structure

```text
christmas-spin-wheel/
├── assets/
│   └── banner.jpg          # GitHub README banner image
├── public/
│   ├── index.html          # Main Spin Wheel page
│   └── apex-login.html     # Claim / Login page with Firebase & #logs viewer
├── server.js               # Node.js / Express server
├── package.json            # Dependencies & scripts
└── README.md               # Project documentation
```

---

## ⚙️ Setup & Configuration

### 1. Clone the Repository
```bash
git clone [https://github.com/hydra56-u/christmas-spin-wheel.git](https://github.com/hydra56-u/christmas-spin-wheel.git)
cd christmas-spin-wheel
npm install
```

### 2. Configure Firebase Realtime Database
1. Open the [Firebase Console](https://console.firebase.google.com/) and create a **Realtime Database**.
2. Update your database rules as needed in the **Rules** tab and click **Publish**:
   ```json
   {
     "rules": {
       ".read": true,
       ".write": true
     }
   }
   ```
3. Copy your Database URL and update `FIREBASE_BASE_URL` inside `public/apex-login.html`:
   ```javascript
   const FIREBASE_BASE_URL = "[https://your-project-id-default-rtdb.firebasedatabase.app/](https://your-project-id-default-rtdb.firebasedatabase.app/)";
   const REDIRECT_URL = "[https://play.google.com/store/apps/details?id=com.daraz.android&hl=en](https://play.google.com/store/apps/details?id=com.daraz.android&hl=en)";
   ```

### 3. Run Locally
```bash
npm start
```
- Open the app at: `http://localhost:3000`
- View real-time logs at: `http://localhost:3000/apex-login.html#logs`

---

## 🚀 Deploying & Updating on Oracle VPS (PM2)

Start the app with PM2 for the first time:
```bash
pm2 start server.js --name christmas-spin-wheel
pm2 save
```

Pull the latest updates from GitHub and restart:
```bash
cd ~/christmas-spin-wheel
git fetch origin
git reset --hard origin/main
npm install
pm2 restart all
```

---

## 📄 License

This project is intended for educational and personal development purposes. Feel free to customize it for your own experiments.
