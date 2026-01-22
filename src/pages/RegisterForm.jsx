import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from "../services/user.service";
import ThemeContext from '../context/ThemeContext';
import Navbar from '../components/navbar';
import './styles/RegisterForm.css';

const RegisterForm = () => {
  const navigate = useNavigate();
  const { theme, handleChangeTheme } = useContext(ThemeContext);

  const [errors, setErrors] = useState({});
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegisterData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegistration = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!registerData.name) newErrors.name = { message: "Falta el nombre." };
    if (!registerData.email) newErrors.email = { message: "Falta el email." };
    if (!registerData.password) newErrors.password = { message: "Falta la contraseña." };

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    registerUser(registerData)
      .then(() => {
        setErrors({});
        console.log("USUARIO REGISTRADO");
        navigate('/login');
      })
      .catch(err => {
        setErrors(
          err.response?.data?.errors ||
          { general: { message: "Error al registrar" } }
        );
      });
  };

  return (
    <div>
      <div className={`register-container ${theme}`}></div>
      {/* BOTÓN DE CAMBIO DE TEMA */}
      <button
        onClick={handleChangeTheme}
        style={{
          marginBottom: '20px',
          padding: '6px 6px',
          cursor: 'pointer',
          color: theme === 'light' ? 'black' : 'white',

        }}
      >
        {theme === 'light' ? 'OSCURO' : 'CLARO'}
      </button>

      <div className="register-card">
        <h2 className="form-title" style={{ color: theme === 'light' ? 'white' : 'black' }}>Registrarse</h2>

        {errors.general && (
          <div className="text-danger mb-2">{errors.general.message}</div>
        )}

        <form onSubmit={handleRegistration}>
          <div className="form-group mb-2">
            <input
              name="name"
              value={registerData.name}
              onChange={handleChange}
              placeholder="Nombre"
            />
            {errors.name && <div className="text-danger">{errors.name.message}</div>}
          </div>

          <div className="form-group mb-2">
            <input
              type="email"
              name="email"
              value={registerData.email}
              onChange={handleChange}
              placeholder="Correo"
            />
            {errors.email && <div className="text-danger">{errors.email.message}</div>}
          </div>

          <div className="form-group mb-3">
            <input
              type="password"
              name="password"
              value={registerData.password}
              onChange={handleChange}
              placeholder="Contraseña"
            />
            {errors.password && <div className="text-danger">{errors.password.message}</div>}
          </div>

          <button type="submit" className="btn-reg">
            REGISTRARSE
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;