import { useContext } from 'react';
import AuthContext from '../context/authContext';
import SpaceCard from '../components/SpaceCard';
import Navbar from '../components/navbar';
import './styles/BookList.css';

const SpaceList = () => {
  const { user } = useContext(AuthContext); // <-- aquí tenemos el usuario logueado

  // Suponiendo que estas son las mesas
  const spaces = [
    { id: '1', name: 'Mesa 1', type: 'MESA', capacity: 4, active: true },
    { id: '2', name: 'Mesa 2', type: 'MESA', capacity: 4, active: true },
    { id: '3', name: 'Mesa 3', type: 'MESA', capacity: 4, active: true },
  ];

  return (
    <div>
      <Navbar />
      <header>
        <h2>Lista de mesas</h2>
      </header>

      <div className="books-grid">
        {spaces.map(space => (
          <SpaceCard key={space.id} space={space} user={user} />
        ))}
      </div>
    </div>
  );
};

export default SpaceList;
