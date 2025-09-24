import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import AddExperience from './pages/AddExperience';
import About from './pages/About';
import { useState } from 'react';
import { mockExperiences } from './data/mockData';

function App() {
  const [experiences, setExperiences] = useState(mockExperiences);

  const addExperience = (newExperience) => {
    const experience = {
      ...newExperience,
      id: experiences.length + 1,
      likes: 0,
      date: new Date().toISOString().split('T')[0]
    };
    setExperiences([experience, ...experiences]);
  };

  const likeExperience = (id) => {
    setExperiences(experiences.map(exp => 
      exp.id === id ? { ...exp, likes: exp.likes + 1 } : exp
    ));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route 
              path="/" 
              element={<Home experiences={experiences} onLike={likeExperience} />} 
            />
            <Route 
              path="/post/:id" 
              element={<PostDetail experiences={experiences} onLike={likeExperience} />} 
            />
            <Route 
              path="/add-experience" 
              element={<AddExperience onAdd={addExperience} />} 
            />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
