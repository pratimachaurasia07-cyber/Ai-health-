# AI Health Assistant

A comprehensive AI-powered health assistant web application that helps users track their health, analyze symptoms, manage medications, and receive personalized health recommendations.

## Features

### 🏥 Core Health Features
- **AI Symptom Checker**: Get instant analysis of symptoms with urgency assessment
- **Health Tracking**: Monitor vital signs, weight, blood pressure, and other health metrics
- **Medication Manager**: Track medications, dosages, and set reminders
- **Health Tips**: Receive personalized wellness advice and lifestyle recommendations
- **Emergency Support**: Quick access to emergency contacts and first aid guidance

### 🔐 User Management
- User registration and authentication
- Secure user profiles with health information
- Data persistence with SQLite database
- JWT-based authentication

### 📊 Data Visualization
- Health metrics tracking with visual charts
- Trend analysis and health history
- Comprehensive health records management

### 🎨 Modern UI/UX
- Responsive design for all devices
- Modern, clean interface with Tailwind CSS
- Smooth animations and transitions
- Accessibility features and dark mode support

## Technology Stack

- **Backend**: Node.js with Express.js
- **Database**: SQLite3 for data persistence
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS with custom components
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing
- **Charts**: Chart.js for data visualization

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-health-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   JWT_SECRET=your-secret-key-change-in-production
   NODE_ENV=development
   ```

4. **Build CSS (if using Tailwind)**
   ```bash
   npm run build-css
   ```

5. **Start the application**
   ```bash
   npm start
   ```

   For development with auto-restart:
   ```bash
   npm run dev
   ```

6. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
ai-health-assistant/
├── public/                 # Static files and frontend
│   ├── css/               # CSS styles
│   ├── js/                # JavaScript files
│   ├── images/            # Image assets
│   ├── index.html         # Main dashboard page
│   ├── home.html          # Landing page
│   └── dashboard.html     # User dashboard
├── src/                   # Source files
│   └── styles/           # Tailwind CSS source
├── server.js             # Main server file
├── package.json          # Dependencies and scripts
├── tailwind.config.js    # Tailwind configuration
└── README.md            # This file
```

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `GET /api/user/profile` - Get user profile (protected)

### Health Data
- `POST /api/health-records` - Add health record (protected)
- `GET /api/health-records` - Get user's health records (protected)
- `POST /api/medications` - Add medication (protected)
- `GET /api/medications` - Get user's medications (protected)
- `POST /api/symptoms` - Record symptoms (protected)
- `GET /api/symptoms` - Get user's symptoms (protected)

### AI Features
- `POST /api/health-analysis` - AI symptom analysis (protected)
- `GET /api/health-tips` - Get health tips

## Usage

### Getting Started
1. Visit the home page to learn about features
2. Register for a new account or login
3. Complete your health profile
4. Start tracking your health data

### Symptom Checker
1. Select your symptoms from the checklist
2. Add additional information if needed
3. Click "Analyze Symptoms" for AI-powered analysis
4. Review recommendations and urgency level

### Health Tracking
1. Add health records (blood pressure, weight, etc.)
2. View your health history and trends
3. Monitor changes over time

### Medication Management
1. Add your medications with dosages and frequency
2. Track medication schedules
3. Set reminders for doses

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Input validation and sanitization
- SQL injection prevention
- CORS configuration
- Secure session management

## Development

### Adding New Features
1. Create new API endpoints in `server.js`
2. Update frontend JavaScript in `public/js/app.js`
3. Add new UI components to HTML files
4. Update CSS styles as needed

### Database Schema
The application uses SQLite with the following main tables:
- `users` - User accounts and profiles
- `health_records` - Health measurements and data
- `medications` - Medication information
- `symptoms` - Symptom tracking
- `appointments` - Medical appointments

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Disclaimer

⚠️ **Important Medical Disclaimer**

This AI Health Assistant is for informational purposes only and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.

The symptom checker and health recommendations are based on general medical knowledge and should not be considered as professional medical advice. In case of emergency, always call emergency services (911) immediately.

## Support

For support, questions, or feature requests, please:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information
4. Contact the development team

## Future Enhancements

- Integration with wearable devices
- Telemedicine features
- Advanced AI models for better analysis
- Multi-language support
- Mobile app development
- Integration with electronic health records (EHR)
- Real-time health monitoring
- Community features and support groups
