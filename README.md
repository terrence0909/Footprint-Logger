# Footprint Logger

A full-stack web application that helps users track their daily carbon emissions, visualize their environmental impact, and receive personalized tips for reducing their carbon footprint.

## Screenshots

![Dashboard](./FootLogger.png)

## Features

### Core Functionality
- **Activity Logging** - Users can log daily activities including car travel, public transit, flights, meat consumption, electricity use, and recycling
- **CO2 Value Assignment** - Each activity has a pre-defined CO2 value (kg CO2 equivalent)
- **Running Total** - Displays total emissions with weekly goal tracking
- **Visual Summary** - Bar chart showing emissions breakdown by category (Transport, Food, Energy)
- **Category Filtering** - Filter activity history by All, Transport, Food, or Energy categories
- **Local Storage Persistence** - Activities are saved to localStorage as a fallback when backend is unavailable

### User Accounts & Dashboard
- **User Registration & Login** - Secure authentication using JWT tokens
- **MongoDB Storage** - User-specific activity logs stored in MongoDB database
- **Individual Logs** - View all logged activities with delete functionality
- **Total Emissions Summary** - Weekly total displayed prominently with progress bar
- **Community Comparison** - Compare your emissions to the community average
- **Weekly Summary & Streaks** - Track consecutive days of logging activities

### Insight Engine
- **Highest Emission Detection** - Automatically identifies your top emission source
- **Personalized Tips** - Provides targeted reduction tips based on your highest emission category
- **Weekly Goal Tracking** - Set a 50 kg CO2 weekly goal with progress tracking

## Technology Stack

| Layer | Technology |
|-------|------------|
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose ODM |
| Authentication | JWT (JSON Web Tokens), bcrypt |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Charts | Chart.js |
| Styling | Custom CSS (Flexbox/Grid, responsive) |

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/terrence0909/footprint-logger.git
cd footprint-logger
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory with the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/footprint_logger
JWT_SECRET=your_super_secret_key_here
```

Start the MongoDB service:

```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Ubuntu/Debian
sudo systemctl start mongod

# Or run MongoDB in Docker
docker run -d --name mongodb -p 27017:27017 mongo:latest
```

Start the backend server:

```bash
npm start
```

The server will run at `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Serve the frontend using a static server:

```bash
# Using npx
npx serve .

# Using Python
python -m http.server 3000

# Using Live Server in VS Code (right-click index.html)
```

The frontend will be available at `http://localhost:3000`

### 4. Docker Setup (Optional)

From the project root directory:

```bash
docker-compose up --build
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login existing user |
| GET | /api/activities | Get user's activities |
| POST | /api/activities | Add new activity |
| DELETE | /api/activities/:id | Delete an activity |
| GET | /api/activities/summary | Get weekly summary with community average |

## Activity CO2 Values

| Activity | CO2 Value | Category |
|----------|-----------|----------|
| Car travel | 0.21 kg CO2 per km | Transport |
| Public transit | 0.08 kg CO2 per km | Transport |
| Flight | 0.255 kg CO2 per km | Transport |
| Bike/Walk | 0 kg CO2 per km | Transport |
| Meat-based meal | 6.61 kg CO2 per meal | Food |
| Electricity use | 0.5 kg CO2 per kWh | Energy |
| Recycling day | -0.5 kg CO2 | Energy |

## How to Use

1. **Register an account** - Create a new account with username, email, and password
2. **Login** - Access your personalized dashboard
3. **Log activities** - Select an activity type, enter quantity, pick a date, and click Save
4. **View your impact** - Check your total emissions, bar chart, and community comparison
5. **Filter activities** - Use the category buttons to filter your activity history
6. **Get insights** - Review personalized tips based on your highest emission source
7. **Delete activities** - Remove incorrect entries using the delete button
8. **Track your streak** - Log activities daily to build your logging streak

## Project Structure

```
footprint-logger/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Activity.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── activities.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── style.css
│   ├── script.js
│   ├── dashboard.js
│   └── chart.js
└── README.md
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Ensure MongoDB is running locally or update MONGODB_URI to use Atlas |
| CORS errors | Verify backend is running on port 5000 and frontend is on a different port |
| 401 Unauthorized | Check that JWT token exists in localStorage and hasn't expired |
| Chart not displaying | Confirm Chart.js CDN is loaded and canvas element exists |
| Activities not saving | Check browser console for errors and verify backend is running |

## Future Improvements

- Export activity data to CSV or PDF
- Set custom weekly goals per user
- Add more activity types with accurate CO2 values
- Leaderboard for users with lowest emissions
- Email reminders to log daily activities
- Monthly reports and year-over-year comparisons

## License

This project was created as a capstone submission.

## Author

Tshepo Tau