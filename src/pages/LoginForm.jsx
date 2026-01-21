import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from "../services/user.service";
import Navbar from '../components/navbar';
import './styles/LoginForm.css';

const LoginForm = () => {
  const navigate = useNavigate();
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

    // Validación front
    if (!loginData.email || !loginData.password) {
      setErrors({ general: { message: "Rellena todos los campos" } });
      return;
    }

    loginUser(loginData)
      .then(res => {
        setErrors({});
        console.log("LOGUEADO:", res.data);
        // Redirigir tras login
        navigate('/userList');
      })
      .catch(err => {
        if (err.response?.data?.message) {
          setErrors({ general: { message: err.response.data.message } });
        } else {
          setErrors({ general: { message: "Error desconocido" } });
        }
        console.log("ERROR LOGIN:", err);
      });
  };

  return (
    <div>
      {/* <Navbar /> */}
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

          <button type="submit" className="btn-login">INICIAR SESIÓN</button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
