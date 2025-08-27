import React, { useState } from 'react'

const Login = ({ onLogin, onIrRegistro }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin({
      email: formData.email,
      nombre: formData.email.split('@')[0]
    })
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh' 
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ 
            color: '#2c3e50', 
            marginBottom: '10px',
            fontSize: '28px',
            fontWeight: '700'
          }}>
            Bienvenido de nuevo
          </h2>
          <p style={{ color: '#7f8c8d' }}>
            Ingresa a tu cuenta para continuar
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
            Iniciar Sesión
          </button>
        </form>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '20px', 
          paddingTop: '20px', 
          borderTop: '1px solid #ecf0f1' 
        }}>
          <p style={{ color: '#7f8c8d' }}>
            ¿No tienes cuenta?{' '}
            <span 
              onClick={onIrRegistro}
              style={{ 
                color: '#3498db', 
                cursor: 'pointer', 
                fontWeight: '600',
                textDecoration: 'underline'
              }}
            >
              Regístrate aquí
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login