import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from "../services/user.service";
import Navbar from '../components/navbar';
import './styles/RegisterForm.css';

const RegisterForm = () => {
  const navigate = useNavigate();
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

    // Validaciones simples front
    const newErrors = {};
    if (!registerData.name) newErrors.name = { message: "Falta el nombre." };
    if (!registerData.email) newErrors.email = { message: "Falta el email." };
    if (!registerData.password) newErrors.password = { message: "Falta la contraseña." };

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Enviar solo los campos que necesita el backend
    const payload = {
      name: registerData.name,
      email: registerData.email,
      password: registerData.password
    };

    console.log("Enviando datos al backend:", payload);

    registerUser(payload)
      .then(() => {
        setErrors({});
        navigate('/login'); // Redirige al login tras registrarse
      })
      .catch(err => {
        // Manejo de errores según lo que devuelva el backend
        if (err.response?.data?.errors) {
          setErrors(err.response.data.errors);
        } else if (err.response?.data?.message) {
          setErrors({ general: { message: err.response.data.message } });
        } else {
          setErrors({ general: { message: "Error desconocido" } });
        }
      });
  };

  return (
    <div>
      {/* <Navbar /> */}
      <div className="register-card">
        <h2 className="form-title">Registrarse</h2>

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

          <button type="submit" className="btn-reg">REGISTRARSE</button>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
