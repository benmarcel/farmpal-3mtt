
# 🌾 FarmPal  

FarmPal is a digital companion app designed to empower farmers with **AI-driven insights**, **real-time weather updates**, and **farm management tools**.  

It integrates **Google’s Gemini API** for intelligent Q&A, **OpenWeather API** for localized weather forecasts, and provides an easy-to-use inventory system so farmers can keep track of their resources. Additionally, it connects farmers with **extension agents** for expert agricultural support.  

---

## 🚀 Features  

### 🤖 AI Farm Assistant (Gemini API)  
- Ask farming-related questions in natural language.  
- Get instant, intelligent answers from Gemini.  
- Covers topics like pest control, soil management, crop rotation, and more.  

### ☁️ Weather Advisory (OpenWeather API)  
- Real-time weather updates based on location.  
- Daily/weekly forecasts (temperature, rainfall, humidity).  
- Actionable farming advice (e.g., irrigation or harvest timing).  

### 👨‍🌾 Extension Agent Support  
- Farmers can discover and connect with nearby agents.  
- Agent directory stored in MongoDB.  
- In-app support for messaging or contact info.  

### 📦 Farm Inventory Management  
- Add, edit, and remove farm inventory items.  
- Categories: crops, fertilizers, equipment, livestock, etc.  
- Inventory records stored securely in MongoDB.  

---

## 🛠️ Tech Stack  

- **Frontend**: React + Tailwind CSS  
- **Backend**: Node.js (Express)  
- **Database**: MongoDB  
- **External APIs**: Gemini API, OpenWeather API  

---

## ⚙️ System Architecture  

```

React (Frontend)  <—>  Express.js API (Backend)  <—>  MongoDB
|     |
|     └── OpenWeather API
└──────── Gemini API

````

---

## 📥 Installation & Setup  

### Prerequisites  
- Node.js v18+  
- MongoDB (local or Atlas)  
- API keys for Gemini + OpenWeather  

### Steps  

```bash
# Clone repository
git clone https://github.com/your-username/farmpal.git
cd farmpal

# Install dependencies for backend
cd backend
npm install

# Install dependencies for frontend
cd ../frontend
npm install
````

### Environment Variables

Create a `.env` file in **backend** folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
WEATHER_API_KEY=your_openweather_api_key
JWT_SECRET=your_secret_key
```

---

## 📡 API Endpoints (Backend – Express.js)

Base URL: `/api`

---

### 🤖 AI Assistant

#### Ask AI

`POST /farmpal/ai/ask`

* Body:

```json
{ "question": "How do I prevent maize stem borer?" }
```

* Response:

```json
{ "answer": "You can apply biological control using..." }
```

#### AI Diagnosis (Image Upload)

`POST /farmpal/ai/diagnose`

* Multipart form-data with key `image`.
* Example: pest/disease detection from uploaded farm images.
* Response:

```json
{ "diagnosis": "Possible maize leaf blight detected", "confidence": 0.87 }
```

---

### 🔑 Authentication

#### Login

`POST /auth/login`

* Body: `{ "email": "user@example.com", "password": "******" }`

#### Signup

`POST /auth/signup`

* Body: `{ "name": "Farmer Joe", "email": "joe@example.com", "password": "******" }`

#### Get Authenticated User

`GET /auth/me`

* Requires token (JWT).
* Response:

```json
{ "id": "12345", "name": "Farmer Joe", "role": "farmer" }
```

---

### 👨‍🌾 Experts

#### Find Matching Experts

`POST /contact`

* Requires authentication.
* Body contains criteria (e.g., crop type, location).
* Returns a list of experts.

#### Register Expert

`POST /expert/register`

* Body:

```json
{ "name": "John Doe", "specialty": "Crop protection", "phone": "+2348012345678" }
```

---

### 📦 Inventory

#### Get All Inventory Items

`GET /inventory/item`

#### Get Single Inventory Item

`GET /inventory/item/:id`

#### Create Inventory Item

`POST /inventory/item`

* Body:

```json
{
  "name": "Fertilizer NPK 15-15-15",
  "quantity": 50,
  "unit": "kg",
  "category": "Input"
}
```

#### Update Inventory Item

`PATCH /inventory/item/:id`

#### Delete Inventory Item

`DELETE /inventory/item/:id`

---

### ☁️ Weather

#### Get Weather Recommendations

`POST /farmpal/weather/recc`

* Body (example):

```json
{ "lat": 10.5105, "lon": 7.4165 }
```

* Response:

```json
{
  "location": "Kaduna, Nigeria",
  "forecast": {
    "temperature": "28°C",
    "humidity": "72%",
    "advice": "Irrigation recommended in 2 days"
  }
}
```

---

## 🎨 Frontend (React + Tailwind)

* **Pages/Features**:

  * Dashboard (weather + AI Q&A preview).
  * AI Assistant Chat UI.
  * Inventory CRUD interface.
  * Extension Agents Directory.

* **Styling**: TailwindCSS for responsive, mobile-friendly UI.

---

## 🌟 Future Enhancements

* Push notifications for weather alerts.
* Voice-based AI queries.
* Multi-language support (English + local Nigerian languages).
* Offline mode for inventory (sync when online).

---

## 📜 License

This project is licensed under the **MIT License**.


