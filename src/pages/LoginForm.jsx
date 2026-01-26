import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from "../services/user.service";
import AuthContext from '../context/authContext';
import ThemeContext from '../context/ThemeContext';
import './styles/LoginForm.css';

const LoginForm = () => {
  const navigate = useNavigate();
  const { theme, handleChangeTheme } = useContext(ThemeContext);
  const { handleSetUser } = useContext(AuthContext);

  const [errors, setErrors] = useState({});
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      setErrors({ general: { message: "Rellena todos los campos" } });
      return;
    }

    loginUser(loginData)
      .then(res => {
        setErrors({});
        console.log("LOGUEADO:", res.data);
        handleSetUser(res.data); // --> authContext.jsx
        navigate('/SpaceList');
      })
      .catch(err => {
        if (err.response?.data?.message) {
          setErrors({ general: { message: err.response.data.message } });
        } else {
          setErrors({ general: { message: "Error desconocido" } });
        }
      });
  };

  return (
    <div  className="total">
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

      <div className="login-card">
        <h2 className="form-title">Iniciar Sesión</h2>
        {errors.general && (
          <div className="text-danger mb-2">{errors.general.message}</div>
        )}

        <form onSubmit={handleLogin}>
          <div className="form-group mb-2">
            <input
              type="email"
              name="email"
              value={loginData.email}
              onChange={handleChange}
              placeholder="Correo"
            />
          </div>

          <div className="form-group mb-3">
            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              placeholder="Contraseña"
            />
          </div>

          <button type="submit" className="btn-login">
            INICIAR SESIÓN
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
