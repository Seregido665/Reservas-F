import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import UserDetail from './pages/UserDetail'
import UserList from './pages/UserList'
import SpaceList from './pages/SpaceList'
import RegisterForm from './pages/RegisterForm'
import LoginForm from './pages/LoginForm'
import ProtectedRoute from './components/ProtectedRoutes';
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/SpaceList" element={<SpaceList />} />
           <Route path="/userList"
              element={
                <ProtectedRoute>
                  <UserList />
                </ProtectedRoute>
              }
            />
          <Route path="/user/:id"
            element={
              <ProtectedRoute>
                <UserDetail />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
