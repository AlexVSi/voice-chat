# 🎙 Voice Chat (React + Node.js + Google Gemini)

Веб-приложение с голосовым вводом и обработкой речи на сервере.  
Клиентская часть реализована на **React + Vite + Tailwind**, сервер — на **Node.js + Express** с интеграцией **Google Gemini API**.

---

---

## 🧩 Стек технологий

### Frontend
- **React 19**
- **Vite**
- **TypeScript**
- **Tailwind CSS**
- **Axios**
- **react-speech-recognition** — работа с Web Speech API

### Backend
- **Node.js**
- **Express**
- **TypeScript**
- **Google Gemini API**
- **dotenv**
- **cors**

---

## ⚙️ Переменные окружения

### 📌 `server/.env`
```env
PORT=0000
GEMINI_API_KEY=your_google_gemini_api_key
```

### 📌 `client/.env`
```env
VITE_API_URL=http://ip:port
```

## ▶️ Запуск проекта
```bash
cd client && pnpm install
cd ../server && pnpm install
cd server
pnpm dev
```