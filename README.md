# InterviewHub - Campus Placement Experience Sharing Platform

A modern React application where students can share and explore interview and online assessment experiences specifically for on-campus company placements.

## 🚀 Features

### Core Functionality
- **Browse Experiences**: View detailed interview and OA experiences from various companies
- **Search & Filter**: Find experiences by company, role, year, difficulty, and keywords
- **Share Experiences**: Comprehensive form to share your interview journey
- **Like System**: Upvote helpful experiences
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Pages
- **Home**: Browse and search through all experiences with advanced filtering
- **Post Detail**: View complete interview details including rounds, questions, and tips
- **Add Experience**: Share your interview experience with a comprehensive form
- **About**: Learn about the platform's mission and purpose

### Technical Features
- **Modern UI**: Clean, student-friendly design with Tailwind CSS
- **Real-time Search**: Instant filtering and search functionality
- **Sort Options**: Sort by most recent, most liked, or oldest
- **Tag System**: Categorize experiences with relevant tags
- **Form Validation**: Comprehensive validation for all input fields

## 🛠️ Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useMemo)
- **Data**: Mock data (easily replaceable with Firebase/backend)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd interview-experiences
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation component
│   ├── ExperienceCard.jsx  # Card for displaying experiences
│   └── SearchAndFilter.jsx # Search and filter functionality
├── pages/              # Page components
│   ├── Home.jsx        # Home page with experience listing
│   ├── PostDetail.jsx  # Detailed view of an experience
│   ├── AddExperience.jsx # Form to add new experiences
│   └── About.jsx       # About page
├── data/               # Data and constants
│   └── mockData.js     # Sample interview experiences
├── App.jsx             # Main app component with routing
├── main.jsx           # Entry point
└── index.css          # Global styles with Tailwind
```

## 🎨 Customization

### Adding New Companies
Edit `src/data/mockData.js` and add new companies to the `companies` array.

### Adding New Roles
Add new roles to the `roles` array in the same file.

### Styling
The app uses Tailwind CSS with custom components defined in `src/index.css`. You can modify the color scheme by updating the primary color values in `tailwind.config.js`.

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Adding Backend Integration

To integrate with Firebase or another backend:

1. Install Firebase SDK:
   ```bash
   npm install firebase
   ```

2. Create a Firebase configuration file
3. Replace the mock data functions in `App.jsx` with Firebase calls
4. Update the data management to use Firebase Firestore

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Key Features Explained

### Search & Filter System
- **Text Search**: Searches across company names, roles, descriptions, and tags
- **Dropdown Filters**: Filter by company, role, year, and difficulty
- **Real-time Updates**: Results update instantly as you type or select filters

### Experience Sharing Form
- **Dynamic Rounds**: Add/remove interview rounds as needed
- **Question Management**: Add multiple questions per round
- **Tag Selection**: Choose from predefined tags or add custom ones
- **Form Validation**: Comprehensive validation with error messages

### Like System
- **Real-time Updates**: Like counts update immediately
- **Persistent State**: Likes are maintained during the session
- **Visual Feedback**: Heart icon changes color on hover

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with React and Tailwind CSS
- Icons from Lucide React
- Designed for the student community

---

**Built with ❤️ for students preparing for campus placements**
