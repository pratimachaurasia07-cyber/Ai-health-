const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const moment = require('moment');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database('./health_assistant.db');

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    age INTEGER,
    gender TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Health records table
  db.run(`CREATE TABLE IF NOT EXISTS health_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    record_type TEXT NOT NULL,
    value TEXT NOT NULL,
    unit TEXT,
    notes TEXT,
    recorded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  // Medications table
  db.run(`CREATE TABLE IF NOT EXISTS medications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    name TEXT NOT NULL,
    dosage TEXT NOT NULL,
    frequency TEXT NOT NULL,
    start_date DATE,
    end_date DATE,
    notes TEXT,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  // Appointments table
  db.run(`CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    doctor_name TEXT NOT NULL,
    specialty TEXT,
    appointment_date DATETIME NOT NULL,
    notes TEXT,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  // Symptoms table
  db.run(`CREATE TABLE IF NOT EXISTS symptoms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    symptom TEXT NOT NULL,
    severity INTEGER CHECK(severity >= 1 AND severity <= 10),
    duration TEXT,
    notes TEXT,
    recorded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// User registration
app.post('/api/register', async (req, res) => {
  const { username, email, password, age, gender } = req.body;
  
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    db.run(
      'INSERT INTO users (username, email, password, age, gender) VALUES (?, ?, ?, ?, ?)',
      [username, email, hashedPassword, age, gender],
      function(err) {
        if (err) {
          return res.status(400).json({ error: 'User already exists' });
        }
        
        const token = jwt.sign({ id: this.lastID, username }, JWT_SECRET);
        res.json({ token, user: { id: this.lastID, username, email, age, gender } });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// User login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Server error' });
    }
    
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET);
    res.json({ token, user: { id: user.id, username: user.username, email: user.email, age: user.age, gender: user.gender } });
  });
});

// Health records endpoints
app.post('/api/health-records', authenticateToken, (req, res) => {
  const { record_type, value, unit, notes } = req.body;
  
  db.run(
    'INSERT INTO health_records (user_id, record_type, value, unit, notes) VALUES (?, ?, ?, ?, ?)',
    [req.user.id, record_type, value, unit, notes],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to save health record' });
      }
      res.json({ id: this.lastID, message: 'Health record saved successfully' });
    }
  );
});

app.get('/api/health-records', authenticateToken, (req, res) => {
  db.all(
    'SELECT * FROM health_records WHERE user_id = ? ORDER BY recorded_at DESC',
    [req.user.id],
    (err, records) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch health records' });
      }
      res.json(records);
    }
  );
});

// Medications endpoints
app.post('/api/medications', authenticateToken, (req, res) => {
  const { name, dosage, frequency, start_date, end_date, notes } = req.body;
  
  db.run(
    'INSERT INTO medications (user_id, name, dosage, frequency, start_date, end_date, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [req.user.id, name, dosage, frequency, start_date, end_date, notes],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to save medication' });
      }
      res.json({ id: this.lastID, message: 'Medication saved successfully' });
    }
  );
});

app.get('/api/medications', authenticateToken, (req, res) => {
  db.all(
    'SELECT * FROM medications WHERE user_id = ? ORDER BY start_date DESC',
    [req.user.id],
    (err, medications) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch medications' });
      }
      res.json(medications);
    }
  );
});

// Symptoms endpoints
app.post('/api/symptoms', authenticateToken, (req, res) => {
  const { symptom, severity, duration, notes } = req.body;
  
  db.run(
    'INSERT INTO symptoms (user_id, symptom, severity, duration, notes) VALUES (?, ?, ?, ?, ?)',
    [req.user.id, symptom, severity, duration, notes],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to save symptom' });
      }
      res.json({ id: this.lastID, message: 'Symptom recorded successfully' });
    }
  );
});

app.get('/api/symptoms', authenticateToken, (req, res) => {
  db.all(
    'SELECT * FROM symptoms WHERE user_id = ? ORDER BY recorded_at DESC',
    [req.user.id],
    (err, symptoms) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch symptoms' });
      }
      res.json(symptoms);
    }
  );
});

// AI Health Assistant endpoint
app.post('/api/health-analysis', authenticateToken, (req, res) => {
  const { symptoms, age, gender, additional_info } = req.body;
  
  // Simple AI-like analysis (in a real app, you'd integrate with a proper AI service)
  const analysis = generateHealthAnalysis(symptoms, age, gender, additional_info);
  res.json(analysis);
});

// Health tips endpoint
app.get('/api/health-tips', (req, res) => {
  const tips = [
    {
      category: "General Health",
      tip: "Drink at least 8 glasses of water daily to stay hydrated",
      importance: "high"
    },
    {
      category: "Exercise",
      tip: "Aim for at least 150 minutes of moderate exercise per week",
      importance: "high"
    },
    {
      category: "Sleep",
      tip: "Get 7-9 hours of quality sleep each night",
      importance: "high"
    },
    {
      category: "Nutrition",
      tip: "Include colorful fruits and vegetables in your daily diet",
      importance: "medium"
    },
    {
      category: "Mental Health",
      tip: "Practice mindfulness or meditation for 10-15 minutes daily",
      importance: "medium"
    }
  ];
  
  res.json(tips);
});

// Function to generate health analysis
function generateHealthAnalysis(symptoms, age, gender, additional_info) {
  const commonConditions = {
    'headache': {
      possible_causes: ['Tension headache', 'Migraine', 'Dehydration', 'Stress'],
      recommendations: ['Rest in a dark room', 'Stay hydrated', 'Consider over-the-counter pain relief', 'Monitor for worsening symptoms'],
      urgency: 'low'
    },
    'fever': {
      possible_causes: ['Viral infection', 'Bacterial infection', 'Inflammatory condition'],
      recommendations: ['Rest and stay hydrated', 'Monitor temperature', 'Consider fever reducers', 'Seek medical attention if fever persists'],
      urgency: 'medium'
    },
    'chest pain': {
      possible_causes: ['Heart condition', 'Muscle strain', 'Anxiety', 'Digestive issues'],
      recommendations: ['Seek immediate medical attention', 'Do not ignore chest pain', 'Call emergency services if severe'],
      urgency: 'high'
    },
    'shortness of breath': {
      possible_causes: ['Asthma', 'Anxiety', 'Heart condition', 'Respiratory infection'],
      recommendations: ['Seek medical attention', 'Avoid triggers', 'Use prescribed inhalers if available'],
      urgency: 'high'
    }
  };

  const analysis = {
    timestamp: new Date().toISOString(),
    symptoms_analyzed: symptoms,
    possible_conditions: [],
    recommendations: [],
    urgency_level: 'low',
    disclaimer: 'This analysis is for informational purposes only and should not replace professional medical advice. Always consult with a healthcare provider for proper diagnosis and treatment.'
  };

  symptoms.forEach(symptom => {
    const condition = commonConditions[symptom.toLowerCase()];
    if (condition) {
      analysis.possible_conditions.push(...condition.possible_causes);
      analysis.recommendations.push(...condition.recommendations);
      if (condition.urgency === 'high') {
        analysis.urgency_level = 'high';
      } else if (condition.urgency === 'medium' && analysis.urgency_level !== 'high') {
        analysis.urgency_level = 'medium';
      }
    }
  });

  // Remove duplicates
  analysis.possible_conditions = [...new Set(analysis.possible_conditions)];
  analysis.recommendations = [...new Set(analysis.recommendations)];

  return analysis;
}

app.listen(PORT, () => {
  console.log(`AI Health Assistant server running on port ${PORT}`);
});
