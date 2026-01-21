import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import UserDetail from './pages/UserDetail'
import UserList from './pages/UserList'
import RegisterForm from './pages/RegisterForm'
import LoginForm from './pages/LoginForm'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/userList" element={<UserList />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/user/:id" element={<UserDetail />} />
          <Route path="/register/editUser/:id" element={<RegisterForm />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
