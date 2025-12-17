🍔Reelato – Food Reels & Discovery Platform
Reelato is a full-stack food discovery platform inspired by short-video applications. It allows food partners to showcase their dishes through engaging video reels, while consumers can explore, like, and save food content. The platform includes secure authentication and role-based access for food partners and consumers.

🚀 Features
🔐 Authentication

Secure user authentication using JWT
Role-based access:
Food Partner
Consumer
Protected routes and APIs
👨‍🍳 Food Partners
Register and login securely
Create and manage food partner profiles
Upload food videos in reel format
Showcase food items through short videos
👤 Consumers
Register and login securely
Browse food reels
Like and save reels for future reference
View food partner profiles

🛠️ Tech Stack

Frontend
React.js
Tailwind CSS
Axios for API communication

Backend
Node.js
Express.js
JWT-based authentication
RESTful API architecture

Database
MongoDB
⚙️ Installation & Setup
Prerequisites
Node.js (v16+)
MongoDB (Local or MongoDB Atlas)

Git
Clone the Repository
git clone https://github.com/your-username/reelato.git
cd reelato
Backend Setup
cd backend
npm install
npm run dev
Create a .env file in the backend folder:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
Frontend Setup
cd frontend
npm install
npm run dev

📁 Project Structure
Reelato/
│
├── frontend/        # React + Tailwind CSS
├── backend/         # Express + MongoDB
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── middleware
│   └── config
└── README.md

🔮 Future Enhancements

🛒 Online food ordering system

💳 Payment gateway integration

📍 Location-based food discovery

🔔 Notifications and offers

📊 Analytics dashboard for food partners

🤝 Contributing

Contributions are welcome!
Fork the repository and submit a pull request.

👨‍💻 Author

Pratyush Prasun
CSE Student | Full-Stack Web Developer
React • Node.js • MongoDB • Tailwind CSS
