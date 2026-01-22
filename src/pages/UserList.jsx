import UserCard from '../components/UserCard'
import Navbar from '../components/navbar'
import './styles/BookList.css'
import { Link } from 'react-router-dom'

const UserList = () => {

  return (
    <div>
      <Navbar />
      <header>
        <h2>Lista de mesas. (GET)</h2>
      </header>

      <div className="books-grid">

      </div>
    </div>
  )
}

export default UserList
