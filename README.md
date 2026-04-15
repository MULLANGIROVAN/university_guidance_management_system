# Global University Guidance Platform

A comprehensive full-stack web application that helps students find and compare universities worldwide based on their academic profile, preferences, and budget.

## 🌟 Features

### 🔐 Authentication System
- **Smart Sign Up**: Collects detailed student profile including qualifications, CGPA, preferred fields, and countries
- **Secure Sign In**: JWT-based authentication with bcrypt password hashing
- **Profile-based Logic**: Automatically shows Bachelor's programs for 12th/Diploma students and Master's programs for B.Tech graduates

### 🎓 University Guidance
- **Comprehensive Database**: 49+ universities from 7 countries (Australia, USA, UK, Canada, Germany, Singapore, Ireland)
- **Advanced Filtering**: Filter by country, degree type, field of study, and CGPA requirements
- **Smart Search**: Real-time search functionality with instant results
- **Detailed Information**: Complete university profiles including tuition fees, rankings, and admission requirements

### 📄 Resume Builder
- **Professional Templates**: Clean, modern resume layouts optimized for university applications
- **Live Preview**: Real-time preview as you build your resume
- **Multiple Sections**: Personal details, education, skills, projects, and experience
- **Easy Export**: Download your resume as PDF or print directly

### 💰 Cost Calculator
- **Comprehensive Costing**: Calculate tuition fees, living expenses, and additional costs
- **University Comparison**: Side-by-side comparison of multiple universities
- **Currency Support**: Multiple currency options for international students
- **Visual Charts**: Interactive cost breakdown with visual representations

### 📊 Dashboard
- **Personalized Welcome**: Customized dashboard based on student profile
- **Recommended Universities**: AI-powered recommendations matching student criteria
- **Quick Actions**: Easy access to all platform features
- **Activity Tracking**: Monitor your application progress

## 🏗️ Technology Stack

### Backend
- **Node.js** with **Express.js** framework
- **MongoDB Atlas** with **Mongoose** ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation

### Frontend
- **HTML5**, **CSS3**, **JavaScript (ES6+)**
- **Font Awesome** for icons
- **Responsive Design** with CSS Grid and Flexbox
- **Modern UI** with animations and transitions

### Database Collections
- **Users**: Student profiles and authentication data
- **Universities**: Comprehensive university information
- **Resumes**: Student resume data and content

## 📁 Project Structure

```
global-university-guidance-platform/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── University.js
│   │   └── Resume.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── universities.js
│   │   └── resumes.js
│   ├── .env
│   ├── seeder.js
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── signup.html
│   ├── signin.html
│   ├── dashboard.html
│   ├── guidance.html
│   ├── resume.html
│   ├── calculator.html
│   ├── styles.css
│   ├── signup.js
│   ├── signin.js
│   ├── dashboard.js
│   ├── guidance.js
│   ├── resume.js
│   └── calculator.js
├── package.json
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Git

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd global-university-guidance-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   - Create a MongoDB Atlas cluster
   - Update the `.env` file with your credentials:
   ```env
   MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/university-guidance
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   ```

4. **Seed the database**
   ```bash
   node backend/seeder.js
   ```
   This will populate the database with 49 universities across 7 countries.

5. **Start the server**
   ```bash
   # For development
   npm run dev
   
   # For production
   npm start
   ```

6. **Access the application**
   - Open your browser and navigate to `http://localhost:5000`
   - The landing page will guide you through the features

## 📊 Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  highestQualification: ['12th', 'Diploma', 'B.Tech / BE'],
  cgpaPercentage: Number,
  preferredField: ['CSE', 'ECE', 'Mechanical', ...],
  preferredCountry: ['Australia', 'USA', 'UK', ...]
}
```

### University Model
```javascript
{
  name: String,
  country: String,
  location: String,
  degreeType: ['Bachelor', 'Master'],
  courses: [String],
  tuitionFeesPerYear: Number,
  minimumCGPA: Number,
  ranking: Number,
  description: String
}
```

### Resume Model
```javascript
{
  userId: ObjectId,
  personalDetails: Object,
  education: [Object],
  skills: [String],
  projects: [Object],
  experience: [Object],
  resumeContent: String
}
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Universities
- `GET /api/universities` - Get all universities with filters
- `GET /api/universities/recommended` - Get personalized recommendations
- `GET /api/universities/:id` - Get university by ID

### Resumes
- `POST /api/resumes/save` - Save/update resume
- `GET /api/resumes/my` - Get user's resume

## 🌍 Universities Coverage

The platform includes universities from:

### Australia (7)
- University of Melbourne
- University of Sydney
- Monash University
- Australian National University
- University of New South Wales
- University of Queensland
- University of Western Australia

### USA (7)
- MIT
- Stanford University
- Harvard University
- California Institute of Technology
- UC Berkeley
- Carnegie Mellon University
- Georgia Institute of Technology

### UK (7)
- University of Oxford
- University of Cambridge
- Imperial College London
- University College London
- University of Edinburgh
- University of Manchester
- King's College London

### Canada (7)
- University of Toronto
- University of British Columbia
- McGill University
- University of Waterloo
- University of Alberta
- McMaster University
- University of Calgary

### Germany (7)
- Technical University of Munich
- RWTH Aachen University
- Heidelberg University
- Humboldt University of Berlin
- Technical University of Berlin
- University of Stuttgart
- University of Hamburg

### Singapore (7)
- National University of Singapore
- Nanyang Technological University
- Singapore Management University
- Singapore University of Technology and Design
- Singapore Institute of Technology
- Singapore University of Social Sciences
- James Cook University Singapore

### Ireland (7)
- Trinity College Dublin
- University College Dublin
- University College Cork
- National University of Ireland Galway
- University of Limerick
- Dublin City University
- Maynooth University

## 🎨 Design Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, professional interface with smooth animations
- **User Experience**: Intuitive navigation and user-friendly interactions
- **Accessibility**: Semantic HTML and ARIA labels for screen readers
- **Performance**: Optimized loading and smooth transitions

## 🔒 Security Features

- **Password Hashing**: bcrypt for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive validation on all inputs
- **CORS Protection**: Cross-origin resource sharing configuration
- **Environment Variables**: Sensitive data stored in environment files

## 🚀 Future Enhancements

- Real university application integration
- Scholarship matching system
- Visa guidance and documentation
- Student community features
- Alumni network connections
- AI-powered career recommendations

## 📞 Support

For any questions or support, please reach out to the development team.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ for students worldwide seeking global education opportunities**
