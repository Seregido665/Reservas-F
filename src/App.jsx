// App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SpaceList from './pages/SpaceList';
import RegisterForm from './pages/RegisterForm';
import LoginForm from './pages/LoginForm';
import Profile from './pages/Profile';           // ← nuevo import
import ProtectedRoute from './components/ProtectedRoutes';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/SpaceList" element={<SpaceList />} />
          
          <Route 
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

        </Routes>
      </div>
    </Router>
  );
}

export default App;