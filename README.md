# Real-Time Collaborative Whiteboard

A real-time multi-user whiteboard that allows users to draw together simultaneously in shared rooms with live synchronization, undo functionality, and board replay.

## 🚀 Features

- Multi-user real-time drawing (WebSockets)
- Room-based collaboration (separate sessions)
- Live user count per room
- Drawing history replay for new users
- Undo functionality (syncs across users)
- Clear board (synchronized)
- Download board as image
- Modern UI with interactive design

---

## 🧠 Tech Stack

- Node.js (Express)
- Socket.io (real-time communication)
- HTML, CSS, JavaScript (frontend)

---

## ⚙️ How to Run

1. Clone the repository:
```bash
git clone https://github.com/masroorahmed402/realtime-collaborative-whiteboard.git
cd realtime-collaborative-whiteboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
node server.js
```

4. Open in browser:
```
http://localhost:3000
```

---

## 🎯 Usage

1. Enter a room name  
2. Share the same room name with others  
3. Draw together in real-time  

---

## 🧠 How It Works

- Uses WebSockets (Socket.io) for real-time communication  
- Each room maintains its own drawing state  
- Server stores drawing history for replay  
- Events (draw, undo, clear) are broadcast to room users  

---

## 📸 Demo

Open multiple tabs and join the same room to see real-time collaboration.

---

## 🔥 Key Learnings

- Real-time event-driven systems  
- WebSocket communication  
- State synchronization across clients  
- Multi-user architecture design  

---

## 👨‍💻 Author

Mohammed Masroor Ahmed
